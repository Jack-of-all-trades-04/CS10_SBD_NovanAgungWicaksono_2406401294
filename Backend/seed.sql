-- 1. Bersihkan tabel lama (Opsional, agar tidak duplikat saat testing ulang)
DROP TABLE IF EXISTS transactions;
DROP TABLE IF EXISTS items;
DROP TABLE IF EXISTS users;

-- 2. Create tables dengan penyesuaian kolom plan_type
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(150) UNIQUE NOT NULL,
    phone VARCHAR(20),
    password VARCHAR(255) NOT NULL, -- Di produksi, ini harus berupa hash bcrypt
    balance INTEGER DEFAULT 0,
    plan_type VARCHAR(20) DEFAULT 'Free', -- Ditambahkan untuk Modul 10
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE items (
    id SERIAL PRIMARY KEY,
    name VARCHAR(200) NOT NULL,
    price INTEGER NOT NULL,
    stock INTEGER NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE transactions (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    item_id INTEGER NOT NULL REFERENCES items(id) ON DELETE CASCADE,
    quantity INTEGER NOT NULL,
    total INTEGER NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 3. Insert sample users (Pastikan password sesuai dengan format bcrypt jika backend melakukan compare)
-- Catatan: Jika backend menggunakan bcrypt.compare, password 'password123' mentah akan gagal login.
-- Untuk testing, lebih baik register lewat UI, tapi ini untuk struktur awal:
INSERT INTO users (name, username, email, phone, password, balance, plan_type) VALUES
('Alice', 'alice', 'alice@example.com', '+628123456', '$2b$10$7R.4bM9JdJ/6XzBfU5GZ.uWpDkGzZfGfGfGfGfGfGfGfGfGfG', 200000, 'Free'),
('Bob', 'bob', 'bob@example.com', '+628123457', '$2b$10$7R.4bM9JdJ/6XzBfU5GZ.uWpDkGzZfGfGfGfGfGfGfGfGfGfG', 0, 'Pro'),
('Charlie', 'charlie', 'charlie@example.com', '+628123458', '$2b$10$7R.4bM9JdJ/6XzBfU5GZ.uWpDkGzZfGfGfGfGfGfGfGfGfGfG', 500000, 'Mathematician');

-- 4. Insert Items (Termasuk Paket Subscription sebagai Item)
INSERT INTO items (name, price, stock) VALUES
('Free Tier Access', 0, 9999),          -- ID 1
('Pro Tier Upgrade', 50000, 9999),      -- ID 2
('Mathematician Tier Upgrade', 150000, 9999), -- ID 3
('Laptop Asus', 10000000, 5),
('Mouse Logi', 150000, 50);

-- 5. Insert sample transactions
INSERT INTO transactions (user_id, item_id, quantity, total, status, description) VALUES
(1, 2, 1, 50000, 'pending', 'Upgrade ke paket Pro'),
(3, 3, 1, 150000, 'paid', 'Pembelian paket Mathematician');