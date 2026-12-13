<?php
// index.php
session_start();
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// Trả về JSON trừ khi login callback (cần redirect)
if (strpos($_SERVER['REQUEST_URI'], '/auth/google/') === false) {
    header("Content-Type: application/json; charset=UTF-8");
}

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once 'config.php';

// Lấy URI hiện tại
$request_uri = $_SERVER['REQUEST_URI'];
$base_path = '/api/v1'; // Điều chỉnh nếu bạn đặt thư mục ở nơi khác

// Hàm helper để route
function matchRoute($method, $path) {
    global $request_uri, $base_path;
    $request_method = $_SERVER['REQUEST_METHOD'];
    
    // Đơn giản hóa routing: Xóa query string
    $uri_without_query = explode('?', $request_uri)[0];
    // Loại bỏ đường dẫn thư mục ảo nếu chạy trên hosting (tùy cấu hình)
    
    if ($method === $request_method && strpos($uri_without_query, $base_path . $path) !== false) {
        return true;
    }
    return false;
}

// ==========================================
// ĐỊNH TUYẾN (ROUTER) - Tương đương router.go
// ==========================================

// 1. Health check
if (matchRoute('GET', '/health')) {
    echo json_encode([
        "status" => "ok",
        "service" => "Synexan PHP Backend",
        "time" => date('c')
    ]);
    exit();
}

// 2. Blogs API
if (matchRoute('GET', '/blogs')) {
    require_once 'api/blogs.php';
    getBlogs();
    exit();
}

if (matchRoute('POST', '/contacts')) {
    require_once 'api/contacts.php';
    submitContact();
    exit();
}

// Projects & Tasks
if (matchRoute('GET', '/projects')) {
    require_once 'api/projects.php';
    getProjects();
    exit();
}
if (matchRoute('POST', '/projects')) {
    require_once 'api/projects.php';
    createProject();
    exit();
}
if (matchRoute('GET', '/tasks')) {
    require_once 'api/projects.php';
    getTasks();
    exit();
}
if (matchRoute('POST', '/tasks')) {
    require_once 'api/projects.php';
    createTask();
    exit();
}
if (matchRoute('PUT', '/tasks/status')) {
    require_once 'api/projects.php';
    updateTask();
    exit();
}

if (matchRoute('PUT', '/projects')) {
    require_once 'api/projects.php';
    updateProject();
    exit();
}

if (matchRoute('DELETE', '/projects')) {
    require_once 'api/projects.php';
    deleteProject();
    exit();
}
if (matchRoute('DELETE', '/tasks')) {
    require_once 'api/projects.php';
    deleteTask();
    exit();
}




if (matchRoute('POST', '/upload')) {
    require_once 'api/upload.php';
    handleUpload();
    exit();
}

// 3. Auth & Users API

if (matchRoute('GET', '/users')) {
    require_once 'api/users.php';
    getUsers();
    exit();
}

if (matchRoute('POST', '/auth/login')) {
    require_once 'api/auth.php';
    login();
    exit();
}

if (matchRoute('POST', '/auth/register')) {
    require_once 'api/auth.php';
    register();
    exit();
}

if (matchRoute('GET', '/auth/google/login')) {
    require_once 'api/auth.php';
    googleLogin();
    exit();
}

if (matchRoute('GET', '/auth/google/callback')) {
    require_once 'api/auth.php';
    googleCallback();
    exit();
}

if (matchRoute('GET', '/users/me')) {
    require_once 'api/auth.php';
    getMe();
    exit();
}

if (matchRoute('POST', '/auth/logout')) {
    require_once 'api/auth.php';
    logout();
    exit();
}

// Mặc định 404
http_response_code(404);
echo json_encode(["error" => "Endpoint not found"]);
?>
