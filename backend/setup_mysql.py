import mysql.connector
conn = mysql.connector.connect(host='127.0.0.1', user='root', password='', port=3307)
c = conn.cursor()
c.execute('CREATE DATABASE IF NOT EXISTS lefun_db')
c.execute('USE lefun_db')
c.execute('CREATE TABLE IF NOT EXISTS users (id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL, email VARCHAR(150) UNIQUE NOT NULL, password VARCHAR(255) NOT NULL, role VARCHAR(50) NOT NULL, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)')
conn.commit()
print('Success: lefun_db created!')
