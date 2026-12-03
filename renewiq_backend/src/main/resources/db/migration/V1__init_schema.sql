CREATE TABLE tenants (
 id BIGSERIAL PRIMARY KEY, name VARCHAR(160) NOT NULL, email VARCHAR(255) NOT NULL UNIQUE,
 owner_name VARCHAR(160) NOT NULL, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE users (
 id BIGSERIAL PRIMARY KEY, tenant_id BIGINT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
 full_name VARCHAR(160) NOT NULL, email VARCHAR(255) NOT NULL UNIQUE, password_hash VARCHAR(100) NOT NULL,
 role VARCHAR(20) NOT NULL CHECK (role IN ('ADMIN','STAFF')), is_active BOOLEAN NOT NULL DEFAULT true,
 created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE customers (
 id BIGSERIAL PRIMARY KEY, tenant_id BIGINT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
 name VARCHAR(160) NOT NULL, email VARCHAR(255), phone VARCHAR(40), status VARCHAR(30) NOT NULL DEFAULT 'active',
 join_date DATE NOT NULL DEFAULT CURRENT_DATE, notes TEXT, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE plans (
 id BIGSERIAL PRIMARY KEY, tenant_id BIGINT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
 name VARCHAR(120) NOT NULL, price NUMERIC(12,2) NOT NULL CHECK (price >= 0), "interval" VARCHAR(20) NOT NULL,
 description TEXT, features JSONB NOT NULL DEFAULT '[]'::jsonb, active BOOLEAN NOT NULL DEFAULT true,
 created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE subscriptions (
 id BIGSERIAL PRIMARY KEY, tenant_id BIGINT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
 customer_id BIGINT NOT NULL, plan_id BIGINT NOT NULL, status VARCHAR(30) NOT NULL DEFAULT 'active',
 start_date DATE NOT NULL, end_date DATE NOT NULL, next_renewal_date DATE, amount NUMERIC(12,2) NOT NULL,
 auto_renew BOOLEAN NOT NULL DEFAULT true, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
 CONSTRAINT fk_sub_customer FOREIGN KEY (customer_id) REFERENCES customers(id), CONSTRAINT fk_sub_plan FOREIGN KEY (plan_id) REFERENCES plans(id)
);
CREATE TABLE invoices (
 id BIGSERIAL PRIMARY KEY, tenant_id BIGINT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
 customer_id BIGINT NOT NULL REFERENCES customers(id), subscription_id BIGINT REFERENCES subscriptions(id),
 invoice_number VARCHAR(60) NOT NULL, amount NUMERIC(12,2) NOT NULL, status VARCHAR(30) NOT NULL DEFAULT 'pending',
 due_date DATE NOT NULL, paid_date DATE, currency VARCHAR(3) NOT NULL DEFAULT 'INR',
 created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now(), UNIQUE (tenant_id, invoice_number)
);
CREATE TABLE invoice_items (
 id BIGSERIAL PRIMARY KEY, tenant_id BIGINT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
 invoice_id BIGINT NOT NULL REFERENCES invoices(id) ON DELETE CASCADE, description VARCHAR(255) NOT NULL,
 quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0), unit_price NUMERIC(12,2) NOT NULL, amount NUMERIC(12,2) NOT NULL,
 created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE payments (
 id BIGSERIAL PRIMARY KEY, tenant_id BIGINT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
 invoice_id BIGINT REFERENCES invoices(id), amount NUMERIC(12,2) NOT NULL, status VARCHAR(30) NOT NULL,
 payment_method VARCHAR(40), transaction_id VARCHAR(160) NOT NULL UNIQUE, paid_at TIMESTAMPTZ,
 created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE reminders (
 id BIGSERIAL PRIMARY KEY, tenant_id BIGINT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
 customer_id BIGINT REFERENCES customers(id), subscription_id BIGINT REFERENCES subscriptions(id),
 channel VARCHAR(30) NOT NULL DEFAULT 'email', message TEXT NOT NULL, scheduled_at TIMESTAMPTZ NOT NULL,
 status VARCHAR(30) NOT NULL DEFAULT 'pending', sent_at TIMESTAMPTZ, created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE activities (
 id BIGSERIAL PRIMARY KEY, tenant_id BIGINT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
 user_id BIGINT REFERENCES users(id), action VARCHAR(80) NOT NULL, entity_type VARCHAR(80) NOT NULL,
 entity_id BIGINT, details JSONB NOT NULL DEFAULT '{}'::jsonb, created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE ai_insights (
 id BIGSERIAL PRIMARY KEY, tenant_id BIGINT NOT NULL REFERENCES tenants(id) ON DELETE CASCADE,
 type VARCHAR(40) NOT NULL, title VARCHAR(200) NOT NULL, description TEXT NOT NULL,
 severity VARCHAR(30) NOT NULL DEFAULT 'info', data JSONB NOT NULL DEFAULT '{}'::jsonb,
 generated_at TIMESTAMPTZ NOT NULL DEFAULT now(), created_at TIMESTAMPTZ NOT NULL DEFAULT now(), updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_users_tenant_role ON users(tenant_id, role);
CREATE INDEX idx_customers_tenant_status ON customers(tenant_id, status);
CREATE INDEX idx_customers_tenant_created ON customers(tenant_id, created_at);
CREATE INDEX idx_plans_tenant_status ON plans(tenant_id, active);
CREATE INDEX idx_plans_tenant_created ON plans(tenant_id, created_at);
CREATE INDEX idx_subscriptions_tenant_status ON subscriptions(tenant_id, status);
CREATE INDEX idx_subscriptions_tenant_renewal ON subscriptions(tenant_id, next_renewal_date);
CREATE INDEX idx_subscriptions_tenant_created ON subscriptions(tenant_id, created_at);
CREATE INDEX idx_invoices_tenant_status ON invoices(tenant_id, status);
CREATE INDEX idx_invoices_tenant_created ON invoices(tenant_id, created_at);
CREATE INDEX idx_invoice_items_tenant_created ON invoice_items(tenant_id, created_at);
CREATE INDEX idx_payments_tenant_status ON payments(tenant_id, status);
CREATE INDEX idx_payments_tenant_created ON payments(tenant_id, created_at);
CREATE INDEX idx_reminders_tenant_status ON reminders(tenant_id, status);
CREATE INDEX idx_reminders_tenant_created ON reminders(tenant_id, created_at);
CREATE INDEX idx_activities_tenant_created ON activities(tenant_id, created_at);
CREATE INDEX idx_ai_insights_tenant_created ON ai_insights(tenant_id, created_at);
CREATE INDEX idx_ai_insights_tenant_severity ON ai_insights(tenant_id, severity);
