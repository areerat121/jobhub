SET NAMES utf8mb4;
DROP DATABASE IF EXISTS rproduct_db;
CREATE DATABASE rproduct_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE rproduct_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(150) NOT NULL,
    role ENUM('SuperAdmin', 'Admin', 'staff', 'customer') DEFAULT 'customer',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    company_name VARCHAR(150) NOT NULL,
    job_type ENUM('full-time', 'part-time', 'internship') NOT NULL,
    location VARCHAR(150) NOT NULL,
    salary_or_allowance VARCHAR(100),
    description TEXT NOT NULL,
    requirements TEXT,
    status ENUM('open', 'closed') DEFAULT 'open',
    created_by INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE applications (
    id INT AUTO_INCREMENT PRIMARY KEY,
    job_id INT NOT NULL,
    user_id INT NOT NULL,
    resume_url VARCHAR(255),
    cover_letter TEXT,
    status ENUM('pending', 'reviewing', 'interview', 'accepted', 'rejected') DEFAULT 'pending',
    applied_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (job_id) REFERENCES jobs(id) ON DELETE CASCADE,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO users (username, email, password, full_name, role) VALUES 
('superadmin', 'super@jobhub.com', '$2a$10$v/6uXw4NEL8JWz5vjeBNvOayN8oEu6j1O8A9YjSI047eSM0sivhsy', 'ผู้ดูแลระบบสูงสุด', 'SuperAdmin');

INSERT INTO jobs (title, company_name, job_type, location, salary_or_allowance, description, requirements, created_by) VALUES
('Full-Stack Developer (Vue / Node.js)', 'Tech Siam Co., Ltd.', 'full-time', 'กรุงเทพฯ (BTS อโศก)', '45,000 - 65,000 บาท', 'พัฒนาเว็บแอปพลิเคชันระบบองค์กรด้วย Vue 3 และ Node.js', 'มีประสบการณ์ Vue.js, Express, MySQL อย่างน้อย 1 ปี', 1),
('นักศึกษาฝึกงาน Web Developer (สหกิจศึกษา)', 'JobHub Thailand', 'internship', 'ขอนแก่น / Work from Home', 'เบี้ยเลี้ยง 300 บาท/วัน', 'ร่วมพัฒนาฟีเจอร์ใหม่บนแพลตฟอร์ม JobHub ร่วมกับทีม Senior Developer', 'กำลังศึกษาสาขาวิทยาการคอมพิวเตอร์ หรือวิศวกรรมซอฟต์แวร์', 1);