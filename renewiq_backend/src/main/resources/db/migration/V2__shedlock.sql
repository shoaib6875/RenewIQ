CREATE TABLE shedlock (
    name VARCHAR(64) NOT NULL PRIMARY KEY,
    lock_until TIMESTAMP(3) NOT NULL,
    locked_at TIMESTAMP(3) NOT NULL,
    locked_by VARCHAR(255) NOT NULL
);

ALTER TABLE reminders ADD COLUMN renewal_cycle_date DATE;
CREATE UNIQUE INDEX uq_reminder_renewal_cycle
    ON reminders (tenant_id, subscription_id, renewal_cycle_date)
    WHERE subscription_id IS NOT NULL AND renewal_cycle_date IS NOT NULL;

ALTER TABLE invoices ADD COLUMN renewal_cycle_date DATE;
CREATE UNIQUE INDEX uq_invoice_renewal_cycle
    ON invoices (tenant_id, subscription_id, renewal_cycle_date)
    WHERE subscription_id IS NOT NULL AND renewal_cycle_date IS NOT NULL;
