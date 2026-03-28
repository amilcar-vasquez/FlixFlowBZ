-- FlixFlowBz Database Schema
-- PostgreSQL schema for Netflix account management system

-- Users/Admin table
CREATE TABLE admin_users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(50) DEFAULT 'admin',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Netflix Accounts table
CREATE TABLE accounts (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  subscription_type VARCHAR(50) NOT NULL,
  max_profiles INT DEFAULT 4,
  extra_member_slots INT DEFAULT 0,
  monthly_cost DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Customers table
CREATE TABLE customers (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  phone_number VARCHAR(20),
  account_id INT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  profile_name VARCHAR(255),
  monthly_billing DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Subscriptions table
CREATE TABLE subscriptions (
  id SERIAL PRIMARY KEY,
  account_id INT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  start_date DATE NOT NULL,
  end_date DATE,
  plan VARCHAR(50) NOT NULL,
  cost DECIMAL(10, 2) NOT NULL,
  status VARCHAR(50) DEFAULT 'active',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Payments table
CREATE TABLE payments (
  id SERIAL PRIMARY KEY,
  customer_id INT NOT NULL REFERENCES customers(id) ON DELETE CASCADE,
  account_id INT NOT NULL REFERENCES accounts(id) ON DELETE CASCADE,
  amount DECIMAL(10, 2) NOT NULL,
  due_date DATE NOT NULL,
  payment_date DATE,
  status VARCHAR(50) DEFAULT 'pending',
  month_year VARCHAR(10) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Notification templates (MUST be before notifications table)
CREATE TABLE notification_templates (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  template_type VARCHAR(50) NOT NULL,
  subject VARCHAR(255),
  body TEXT NOT NULL,
  variables JSON,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Notifications table
CREATE TABLE notifications (
  id SERIAL PRIMARY KEY,
  customer_id INT REFERENCES customers(id) ON DELETE CASCADE,
  template_id INT REFERENCES notification_templates(id),
  message_body TEXT NOT NULL,
  type VARCHAR(50) NOT NULL,
  status VARCHAR(50) DEFAULT 'pending',
  sent_at TIMESTAMP,
  phone_number VARCHAR(20) NOT NULL,
  provider VARCHAR(50) DEFAULT 'whatsapp',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Activity logs table
CREATE TABLE activity_logs (
  id SERIAL PRIMARY KEY,
  user_id INT REFERENCES admin_users(id),
  account_id INT REFERENCES accounts(id),
  customer_id INT REFERENCES customers(id),
  action VARCHAR(255) NOT NULL,
  action_type VARCHAR(50) NOT NULL,
  details JSON,
  ip_address VARCHAR(50),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for performance
CREATE INDEX idx_customers_account_id ON customers(account_id);
CREATE INDEX idx_customers_status ON customers(status);
CREATE INDEX idx_payments_customer_id ON payments(customer_id);
CREATE INDEX idx_payments_account_id ON payments(account_id);
CREATE INDEX idx_payments_status ON payments(status);
CREATE INDEX idx_payments_month_year ON payments(month_year);
CREATE INDEX idx_notifications_customer_id ON notifications(customer_id);
CREATE INDEX idx_notifications_status ON notifications(status);
CREATE INDEX idx_activity_logs_account_id ON activity_logs(account_id);
CREATE INDEX idx_activity_logs_created_at ON activity_logs(created_at);
CREATE INDEX idx_subscriptions_account_id ON subscriptions(account_id);

-- Sample data
INSERT INTO accounts (email, password_hash, subscription_type, max_profiles, extra_member_slots, monthly_cost)
VALUES
  ('darleneju@gmail.com', '$2b$10$hashedpassword1', 'Premium', 4, 2, 22.00),
  ('belizeno@gmail.com', '$2b$10$hashedpassword2', 'Premium', 4, 2, 22.00),
  ('amilcar@appspirebz.com', '$2b$10$hashedpassword3', 'Premium', 4, 2, 22.00),
  ('amilcar@vns.edu.bz', '$2b$10$hashedpassword4', 'Premium', 4, 2, 22.00);

INSERT INTO customers (name, phone_number, account_id, profile_name, monthly_billing, status)
VALUES
  -- Account 1 (darleneju@gmail.com)
  ('Ma Jane', '+5016540107', 1, 'Ma Jane', 15.00, 'active'),
  ('Evian', '+5016717344', 1, 'Evian', 15.00, 'active'),
  ('Judz', '+5016717344', 1, 'Judz', 15.00, 'active'),
  ('Gianna', '+5016540107', 1, 'Gianna', 15.00, 'active'),

  -- Account 2 (belizeno@gmail.com)
  ('Edvin Y Ana', '+5016015677', 2, 'Edvin Y Ana', 15.00, 'active'),
  ('Dai and Migs', '+5016056682', 2, 'Dai and Migs', 15.00, 'active'),

  -- Account 3 (amilcar@appspirebz.com)
  ('Hna Lavern', '+5016500000', 3, 'Hna Lavern', 15.00, 'active'),
  ('Juan Mo', '+5016248441', 3, 'Juan Mo', 15.00, 'active'),
  ('Ivon Aguilar', '+5016500001', 3, 'Ivon Aguilar', 15.00, 'active'),

  -- Account 4 (amilcar@vns.edu.bz)
  ('Israel Y Clarita', '+5016500002', 4, 'Israel Y Clarita', 15.00, 'active'),
  ('Princei', '+5016147674', 4, 'Princei', 15.00, 'active');

INSERT INTO notification_templates (name, template_type, subject, body, variables, is_active)
VALUES
  ('Billing Reminder', 'billing', 'Payment Reminder', 'Hi {name}! 👋 Your Netflix subscription payment of ${amount} is due on {date}. Please pay on time to avoid service interruption. Thank you! — FlixFlowBz', '["name", "amount", "date"]', TRUE),
  ('Overdue Alert', 'overdue', 'Overdue Payment Alert', 'Hi {name} ⚠️ Your Netflix payment of ${amount} is now {days} days overdue. Please settle this immediately to avoid account suspension. — FlixFlowBz', '["name", "amount", "days"]', TRUE),
  ('Password Change Notification', 'password_change', 'Password Updated', 'Hi {name}! 🔑 Your Netflix account password has been updated. New password: {password}. Keep this safe and do not share it. — FlixFlowBz', '["name", "password"]', TRUE),
  ('Welcome Message', 'welcome', 'Welcome to FlixFlowBz', 'Welcome to FlixFlowBz, {name}! 🎉 Your Netflix access is ready. Profile: {profile} on account {account}. Monthly billing: ${amount}/month. Questions? Reply here. — FlixFlowBz', '["name", "profile", "account", "amount"]', TRUE);
