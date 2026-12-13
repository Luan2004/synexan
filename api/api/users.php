<?php

function getUsers() {
    $db = getDB();
    if (!isset($_SESSION['user_id'])) {
        http_response_code(401);
        echo json_encode(["error" => "Unauthorized"]);
        return;
    }
    
    $stmt = $db->prepare("SELECT role FROM users WHERE id = ?");
    $stmt->execute([$_SESSION['user_id']]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    if (!$user || $user['role'] !== 'admin') {
        http_response_code(403);
        echo json_encode(["error" => "Forbidden"]);
        return;
    }
    
    $stmt = $db->query("SELECT id, name, email, role, created_at FROM users ORDER BY id DESC");
    echo json_encode(["data" => $stmt->fetchAll(PDO::FETCH_ASSOC)]);
}
