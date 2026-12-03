# RenewIQ Backend Engineering Rules

## Tech Stack
- Java 21, Spring Boot 3.x, Maven
- PostgreSQL + Flyway migrations
- Spring Security with stateless JWT Authentication
- Redis (caching & ShedLock), AWS S3 SDK (invoice PDFs), Gemini API (AI insights)

## Multi-Tenancy & Database Rules
- Standardize tenant table as `tenants` and foreign key as `tenant_id` across ALL tables (do not use `companies` or `company_id`).
- Enforce tenant isolation automatically via a JWT filter + `TenantContext` (`ThreadLocal`) so no tenant can ever read or modify another tenant's data.
- Add composite indexes on `(tenant_id, status)`, `(tenant_id, next_renewal_date)`, and `(tenant_id, created_at)`.

## Production Patterns
- Protect all `@Scheduled` background jobs with ShedLock.
- Enforce idempotency on payment webhooks using a unique `transaction_id` constraint.
- Record key create/update/delete mutations in the `activities` table using a Spring AOP `@Auditable` annotation.
- Always match JSON field names and endpoint paths expected by `renewiq-frontend`.
