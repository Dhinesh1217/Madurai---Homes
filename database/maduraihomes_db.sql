CREATE DATABASE IF NOT EXISTS maduraihomes_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE maduraihomes_db;

CREATE TABLE roles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE users (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  role_id INT NOT NULL,
  full_name VARCHAR(120) NOT NULL,
  email VARCHAR(180) NOT NULL UNIQUE,
  phone VARCHAR(20),
  password_hash VARCHAR(255) NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_users_role FOREIGN KEY (role_id) REFERENCES roles(id)
) ENGINE=InnoDB;

CREATE TABLE property_categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL UNIQUE,
  slug VARCHAR(80) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE locations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  district VARCHAR(100) NOT NULL DEFAULT 'Madurai',
  is_active BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

CREATE TABLE properties (
  id BIGINT AUTO_INCREMENT PRIMARY KEY,
  owner_id BIGINT NULL,
  category_id INT NOT NULL,
  location_id INT NOT NULL,
  title VARCHAR(180) NOT NULL,
  listing_type ENUM('sale','rent') NOT NULL DEFAULT 'sale',
  price DECIMAL(15,2) NOT NULL,
  area_sqft DECIMAL(12,2) NULL,
  description TEXT NULL,
  is_featured BOOLEAN NOT NULL DEFAULT FALSE,
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_property_price (price),
  INDEX idx_property_featured (is_featured),
  INDEX idx_property_category (category_id),
  INDEX idx_property_location (location_id),
  CONSTRAINT fk_properties_owner FOREIGN KEY (owner_id) REFERENCES users(id),
  CONSTRAINT fk_properties_category FOREIGN KEY (category_id) REFERENCES property_categories(id),
  CONSTRAINT fk_properties_location FOREIGN KEY (location_id) REFERENCES locations(id)
) ENGINE=InnoDB;

INSERT INTO roles(name) VALUES ('customer'), ('agent'), ('admin');
INSERT INTO property_categories(name, slug) VALUES
 ('Land','land'), ('Flat','flats-apartments'), ('Villa','villas-independent-houses'),
 ('Plot','residential-plots'), ('Commercial','commercial-properties');
INSERT INTO locations(name) VALUES
 ('Anna Nagar'), ('K.K. Nagar'), ('Tallakulam'), ('Thirunagar'), ('Goripalayam'),
 ('Mattuthavani'), ('Avaniyapuram'), ('Othakadai'), ('Teppakulam'), ('Villapuram'), ('S.S. Colony'), ('Iyer Bungalow');
