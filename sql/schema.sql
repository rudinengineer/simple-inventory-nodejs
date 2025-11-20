CREATE TABLE products (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50),
  price BIGINT,
  stock INT,
  category VARCHAR(50)
);

INSERT INTO products(name,price,stock,category) VALUES('Nike',450000,30,'Sepatu');
INSERT INTO products(name,price,stock,category) VALUES('Adidas',250000,30,'Sepatu');

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(50),
  role ENUM('supplier','customer')
);

INSERT INTO users(name,role) VALUES('Erick Setyawan', 'customer');
INSERT INTO users(name,role) VALUES('Bagas Setyawan', 'customer');
INSERT INTO users(name,role) VALUES('Agus Setyawan', 'supplier');

CREATE TABLE transactions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  product_id INT,
  customer_id INT,
  qty INT,
  type ENUM('purchase','sale'),
  subtotal BIGINT,
  date DATETIME,
  FOREIGN KEY (product_id) REFERENCES products(id),
  FOREIGN KEY (customer_id) REFERENCES users(id)
);
