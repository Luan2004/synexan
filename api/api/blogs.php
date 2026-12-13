<?php
// api/blogs.php

function getBlogs() {
    $db = getDB();
    try {
        $stmt = $db->prepare("SELECT * FROM blogs WHERE status = 'published' ORDER BY created_at DESC");
        $stmt->execute();
        $blogs = $stmt->fetchAll(PDO::FETCH_ASSOC);
        
        http_response_code(200);
        echo json_encode([
            "data" => $blogs,
            "message" => "Lấy danh sách blog thành công"
        ]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(["error" => "Lỗi server: " . $e->getMessage()]);
    }
}
?>
