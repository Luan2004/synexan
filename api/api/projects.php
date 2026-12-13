<?php
// api/projects.php

function isAdmin() {
    if (!isset($_SESSION['user_id'])) return false;
    $db = getDB();
    $stmt = $db->prepare("SELECT role FROM users WHERE id = ?");
    $stmt->execute([$_SESSION['user_id']]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    return $user && $user['role'] === 'admin';
}

function getProjects() {
    $db = getDB();
    if (isAdmin()) {
        $stmt = $db->query("SELECT * FROM projects WHERE deleted_at IS NULL ORDER BY id DESC");
    } else {
        if (!isset($_SESSION['user_id'])) {
            http_response_code(401);
            echo json_encode(["error" => "Unauthorized"]);
            return;
        }
        $stmt = $db->prepare("SELECT * FROM projects WHERE client_id = ? AND deleted_at IS NULL ORDER BY id DESC");
        $stmt->execute([$_SESSION['user_id']]);
    }
    
    $projects = $stmt->fetchAll(PDO::FETCH_ASSOC);
    foreach ($projects as &$p) {
        $stmt2 = $db->prepare("SELECT count(*) as total, sum(case when status='Done' then 1 else 0 end) as done FROM tasks WHERE project_id = ?");
        $stmt2->execute([$p['id']]);
        $res = $stmt2->fetch(PDO::FETCH_ASSOC);
        $total = (int)$res['total'];
        $done = $res['done'] ? (int)$res['done'] : 0;
        $p['progress'] = $total > 0 ? round(($done / $total) * 100) : 0;
    }
    
    echo json_encode(["data" => $projects]);
}

function createProject() {
    if (!isAdmin()) {
        http_response_code(403);
        echo json_encode(["error" => "Forbidden"]);
        return;
    }
    
    $data = json_decode(file_get_contents("php://input"), true);
    $db = getDB();
    
    $stmt = $db->prepare("INSERT INTO projects (name, client_id, project_type, deal_value, start_date, due_date, priority, status, progress, owner_id, paid_amount, outstanding_amount, payment_status, notes) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)");
    
    $stmt->execute([
        $data['name'] ?? '',
        $data['client_id'] ?? null,
        $data['project_type'] ?? '',
        $data['deal_value'] ?? '',
        $data['start_date'] ?? null,
        $data['due_date'] ?? null,
        $data['priority'] ?? '',
        $data['status'] ?? 'Not Start',
        $data['progress'] ?? 0,
        $_SESSION['user_id'], // owner is admin creating
        $data['paid_amount'] ?? '',
        $data['outstanding_amount'] ?? '',
        $data['payment_status'] ?? '',
        $data['notes'] ?? ''
    ]);
    
    echo json_encode(["message" => "Tạo dự án thành công", "id" => $db->lastInsertId()]);
}

function getTasks() {
    if (!isset($_GET['project_id'])) {
        http_response_code(400);
        echo json_encode(["error" => "Missing project_id"]);
        return;
    }
    
    $db = getDB();
    $stmt = $db->prepare("SELECT * FROM tasks WHERE project_id = ? AND deleted_at IS NULL ORDER BY id ASC");
    $stmt->execute([$_GET['project_id']]);
    echo json_encode(["data" => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
}

function createTask() {
    if (!isAdmin()) {
        http_response_code(403);
        echo json_encode(["error" => "Forbidden"]);
        return;
    }
    
    $data = json_decode(file_get_contents("php://input"), true);
    $db = getDB();
    
    $stmt = $db->prepare("INSERT INTO tasks (project_id, module, name, description, owner_name, start_date, end_date, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?)");
    
    $stmt->execute([
        $data['project_id'] ?? null,
        $data['module'] ?? '',
        $data['name'] ?? '',
        $data['description'] ?? '',
        $data['owner_name'] ?? '',
        $data['start_date'] ?? null,
        $data['end_date'] ?? null,
        $data['status'] ?? 'Not Start'
    ]);
    
    echo json_encode(["message" => "Tạo công việc thành công", "id" => $db->lastInsertId()]);
}

function updateTask() {
    if (!isAdmin()) { 
        http_response_code(403);
        echo json_encode(["error" => "Forbidden"]);
        return;
    }
    
    $data = json_decode(file_get_contents("php://input"), true);
    if (!isset($data['id'])) {
        http_response_code(400);
        echo json_encode(["error" => "Missing data"]);
        return;
    }
    
    $db = getDB();
    
    // Build update query dynamically
    $fields = [];
    $values = [];
    $allowed_fields = ['module', 'name', 'description', 'owner_name', 'start_date', 'end_date', 'status', 'report'];
    
    foreach ($allowed_fields as $field) {
        if (isset($data[$field])) {
            $fields[] = "$field = ?";
            $values[] = $data[$field];
        }
    }
    
    if (empty($fields)) {
        echo json_encode(["message" => "No changes"]);
        return;
    }
    
    $values[] = $data['id'];
    $sql = "UPDATE tasks SET " . implode(', ', $fields) . " WHERE id = ?";
    
    $stmt = $db->prepare($sql);
    $stmt->execute($values);
    
    echo json_encode(["message" => "Cập nhật thành công"]);
}

function updateProject() {
    if (!isAdmin()) { 
        http_response_code(403);
        echo json_encode(["error" => "Forbidden"]);
        return;
    }
    
    $data = json_decode(file_get_contents("php://input"), true);
    if (!isset($data['id'])) {
        http_response_code(400);
        echo json_encode(["error" => "Missing data"]);
        return;
    }
    
    $db = getDB();
    
    $fields = [];
    $values = [];
    $allowed_fields = ['name', 'project_type', 'deal_value', 'start_date', 'due_date', 'priority', 'status', 'progress', 'paid_amount', 'outstanding_amount', 'payment_status', 'notes', 'attachments', 'requirements', 'payment_phases', 'commission_rate', 'expenses', 'custom_task_cols'];
    
    foreach ($allowed_fields as $field) {
        if (isset($data[$field])) {
            $fields[] = "$field = ?";
            $values[] = is_array($data[$field]) ? json_encode($data[$field]) : $data[$field];
        }
    }
    
    if (!empty($fields)) {
        $values[] = $data['id'];
        $sql = "UPDATE projects SET " . implode(', ', $fields) . " WHERE id = ?";
        $stmt = $db->prepare($sql);
        $stmt->execute($values);
    }
    
    echo json_encode(["message" => "Cập nhật dự án thành công"]);
}

function deleteProject() {
    if (!isAdmin()) { 
        http_response_code(403);
        echo json_encode(["error" => "Forbidden"]);
        return;
    }
    $id = $_GET['id'] ?? null;
    if (!$id) return;
    $db = getDB();
    $stmt = $db->prepare("UPDATE projects SET deleted_at = CURRENT_TIMESTAMP WHERE id = ?");
    $stmt->execute([$id]);
    echo json_encode(["message" => "Xóa thành công (Lưu backup 15 ngày)"]);
}

function deleteTask() {
    if (!isAdmin()) { 
        http_response_code(403);
        echo json_encode(["error" => "Forbidden"]);
        return;
    }
    $id = $_GET['id'] ?? null;
    if (!$id) return;
    $db = getDB();
    $stmt = $db->prepare("UPDATE tasks SET deleted_at = CURRENT_TIMESTAMP WHERE id = ?");
    $stmt->execute([$id]);
    echo json_encode(["message" => "Xóa thành công (Lưu backup 15 ngày)"]);
}
