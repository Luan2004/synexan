<?php
// api/auth.php

// Lấy từ biến môi trường (.env)
define('GOOGLE_CLIENT_ID', $_ENV['GOOGLE_CLIENT_ID'] ?? 'YOUR_GOOGLE_CLIENT_ID');
define('GOOGLE_CLIENT_SECRET', $_ENV['GOOGLE_CLIENT_SECRET'] ?? 'YOUR_GOOGLE_CLIENT_SECRET');

// Lấy từ biến môi trường (.env) hoặc dùng mặc định tên miền
define('GOOGLE_REDIRECT_URI', $_ENV['GOOGLE_REDIRECT_URL'] ?? 'https://synexan.id.vn/api/v1/auth/google/callback');

function googleLogin() {
    $authUrl = 'https://accounts.google.com/o/oauth2/v2/auth?' . http_build_query([
        'client_id' => GOOGLE_CLIENT_ID,
        'redirect_uri' => GOOGLE_REDIRECT_URI,
        'response_type' => 'code',
        'scope' => 'email profile',
        'access_type' => 'online'
    ]);
    header("Location: $authUrl");
    exit();
}

function googleCallback() {
    if (!isset($_GET['code'])) {
        die("Lỗi: Không nhận được mã ủy quyền từ Google.");
    }
    
    // 1. Đổi authorization code lấy Access Token
    $tokenUrl = 'https://oauth2.googleapis.com/token';
    $postData = [
        'code' => $_GET['code'],
        'client_id' => GOOGLE_CLIENT_ID,
        'client_secret' => GOOGLE_CLIENT_SECRET,
        'redirect_uri' => GOOGLE_REDIRECT_URI,
        'grant_type' => 'authorization_code'
    ];
    
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, $tokenUrl);
    curl_setopt($ch, CURLOPT_POST, 1);
    curl_setopt($ch, CURLOPT_POSTFIELDS, http_build_query($postData));
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    $tokenResponse = curl_exec($ch);
    curl_close($ch);
    
    $tokenData = json_decode($tokenResponse, true);
    if (isset($tokenData['error'])) {
        die("Lỗi lấy Token: " . ($tokenData['error_description'] ?? $tokenData['error']));
    }
    $accessToken = $tokenData['access_token'];
    
    // 2. Lấy thông tin user (email, name, avatar)
    $ch = curl_init();
    curl_setopt($ch, CURLOPT_URL, 'https://www.googleapis.com/oauth2/v2/userinfo');
    curl_setopt($ch, CURLOPT_HTTPHEADER, ["Authorization: Bearer $accessToken"]);
    curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
    $userResponse = curl_exec($ch);
    curl_close($ch);
    
    $googleUser = json_decode($userResponse, true);
    if (!isset($googleUser['id'])) {
        die("Không lấy được thông tin User từ Google");
    }
    
    // 3. Xử lý Database
    $db = getDB();
    $stmt = $db->prepare("SELECT id FROM users WHERE google_id = ? OR email = ?");
    $stmt->execute([$googleUser['id'], $googleUser['email']]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$user) {
        // Tạo tài khoản mới nếu chưa có
        $stmt = $db->prepare("INSERT INTO users (google_id, name, email, avatar) VALUES (?, ?, ?, ?)");
        $stmt->execute([
            $googleUser['id'],
            $googleUser['name'],
            $googleUser['email'],
            $googleUser['picture'] ?? null
        ]);
        $userId = $db->lastInsertId();
    } else {
        $userId = $user['id'];
        // Có thể cập nhật lại Tên/Avatar tại đây nếu muốn
    }
    
    // 4. Lưu session đăng nhập
    $_SESSION['user_id'] = $userId;
    
    // 5. Quay về trang chủ Frontend (hoặc trang Dashboard)
    header("Location: /");
    exit();
}

function getMe() {
    if (!isset($_SESSION['user_id'])) {
        http_response_code(401);
        echo json_encode(["error" => "Chưa đăng nhập"]);
        return;
    }
    
    $db = getDB();
    $stmt = $db->prepare("SELECT id, name, email, avatar, role, created_at FROM users WHERE id = ?");
    $stmt->execute([$_SESSION['user_id']]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    echo json_encode([
        "message" => "Lấy thông tin thành công",
        "data" => $user
    ]);
}

function logout() {
    session_destroy();
    echo json_encode(["message" => "Đã đăng xuất thành công"]);
}


// ===== EMAIL/PASSWORD AUTH =====

function register() {
    $data = json_decode(file_get_contents("php://input"), true);
    if (!isset($data['name'], $data['email'], $data['password'])) {
        http_response_code(400);
        echo json_encode(["error" => "Thiếu thông tin bắt buộc"]);
        return;
    }
    
    $db = getDB();
    
    // Check email exists
    $stmt = $db->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$data['email']]);
    if ($stmt->fetch()) {
        http_response_code(400);
        echo json_encode(["error" => "Email đã được sử dụng"]);
        return;
    }
    
    $hashed_password = password_hash($data['password'], PASSWORD_DEFAULT);
    
    // google_id có thể để trống với email/password login, nên gán tạm uuid hoặc để string rỗng nếu ko có NOT NULL
    // tuy nhiên bảng của ta yêu cầu google_id NOT NULL UNIQUE, nên ta generate random hoặc dùng uniqid
    $fake_google_id = 'local_' . uniqid();
    
    $stmt = $db->prepare("INSERT INTO users (google_id, name, email, password) VALUES (?, ?, ?, ?)");
    try {
        $stmt->execute([
            $fake_google_id,
            $data['name'],
            $data['email'],
            $hashed_password
        ]);
        
        $_SESSION['user_id'] = $db->lastInsertId();
        echo json_encode(["message" => "Đăng ký thành công"]);
    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(["error" => "Lỗi hệ thống: " . $e->getMessage()]);
    }
}

function login() {
    $data = json_decode(file_get_contents("php://input"), true);
    if (!isset($data['email'], $data['password'])) {
        http_response_code(400);
        echo json_encode(["error" => "Thiếu email hoặc mật khẩu"]);
        return;
    }
    
    $db = getDB();
    $stmt = $db->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([$data['email']]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);
    
    if (!$user || !isset($user['password']) || !password_verify($data['password'], $user['password'])) {
        http_response_code(401);
        echo json_encode(["error" => "Email hoặc mật khẩu không chính xác"]);
        return;
    }
    
    $_SESSION['user_id'] = $user['id'];
    echo json_encode([
        "message" => "Đăng nhập thành công",
        "data" => [
            "id" => $user['id'],
            "name" => $user['name'],
            "email" => $user['email'],
            "role" => $user['role']
        ]
    ]);
}
