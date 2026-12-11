-- Выполнить в phpMyAdmin (вкладка SQL) после schema.sql
CREATE USER IF NOT EXISTS 'portal'@'localhost' IDENTIFIED BY 'portal123';
GRANT ALL PRIVILEGES ON language_portal.* TO 'portal'@'localhost';
FLUSH PRIVILEGES;
