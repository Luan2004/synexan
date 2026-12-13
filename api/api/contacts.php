<?php
// api/contacts.php

function submitContact() {
    $db = getDB();
    
    // Đọc body JSON
    $input = json_decode(file_get_contents('php://input'), true);
    
    if (!isset($input['name']) || !isset($input['email']) || !isset($input['message'])) {
        http_response_code(400);
        echo json_encode(["error" => "Thiếu thông tin bắt buộc (name, email, message)"]);
        return;
    }
    
    try {
        $stmt = $db->prepare("INSERT INTO contacts (name, email, message, created_at) VALUES (?, ?, ?, NOW())");
        $stmt->execute([
            $input['name'],
            $input['email'],
            $input['message']
        ]);
        
        http_response_code(201);
        echo json_encode([
            "message" => "Gửi liên hệ thành công"
        ]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(["error" => "Lỗi server: " . $e->getMessage()]);
    }
}
?>
