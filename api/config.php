<?php
// config.php
// Đã chuyển sang sử dụng SQLite (Database dạng file)

// Hàm đọc file .env đơn giản
function loadEnv() {
    $envFile = __DIR__ . '/../.env';
    if (file_exists($envFile)) {
        $lines = file($envFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
        foreach ($lines as $line) {
            if (strpos(trim($line), '#') === 0) continue;
            if (strpos($line, '=') !== false) {
                list($name, $value) = explode('=', $line, 2);
                $_ENV[trim($name)] = trim($value);
            }
        }
    }
}
loadEnv();


function getDB() {
    // Đường dẫn tới file CSDL (nó sẽ tự động được tạo ra nếu chưa có)
    $db_file = __DIR__ . '/database.sqlite';
    $is_new = !file_exists($db_file);
    
    try {
        $pdo = new PDO("sqlite:" . $db_file);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        // Nếu file mới được tạo lần đầu, hệ thống tự động tạo các bảng và chèn dữ liệu mẫu
        if ($is_new) {
            $pdo->exec("
                CREATE TABLE IF NOT EXISTS blogs (
                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                  title TEXT NOT NULL,
                  slug TEXT NOT NULL,
                  content TEXT NOT NULL,
                  status TEXT DEFAULT 'draft',
                  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
                );
                
                INSERT INTO blogs (title, slug, content, status) 
                VALUES ('Bài viết SQLite đầu tiên', 'bai-viet-sqlite', 'Cơ sở dữ liệu bằng file đã hoạt động!', 'published');
                
                CREATE TABLE IF NOT EXISTS contacts (
                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                  name TEXT NOT NULL,
                  email TEXT NOT NULL,
                  message TEXT NOT NULL,
                  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
                );
                
                CREATE TABLE IF NOT EXISTS users (
                  id INTEGER PRIMARY KEY AUTOINCREMENT,
                  google_id TEXT NOT NULL UNIQUE,
                  name TEXT NOT NULL,
                  email TEXT NOT NULL UNIQUE,
                  avatar TEXT,
                  role TEXT DEFAULT 'user',
                  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
                );
            ");
        }
        
        return $pdo;
    } catch (PDOException $e) {
        die(json_encode(["error" => "Lỗi kết nối SQLite: " . $e->getMessage()]));
    }
}
?>
