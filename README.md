# RenewIQ — Multi-Tenant Subscription & Billing SaaS

![RenewIQ Architecture](docs/architecture.png)

# RenewIQ

**Live frontend preview:** [https://shoaib6875.github.io/RenewIQ/](https://shoaib6875.github.io/RenewIQ/)

RenewIQ is a multi-tenant subscription and renewal management platform for small businesses. The demo tenant is **FitPro Gym**. It gives operators one place to manage customers, plans, memberships, invoices, renewals, payment activity, and AI-assisted retention insights.

## Problem Statement

Subscription businesses often track members, renewals, and collections across disconnected spreadsheets and manual reminders. RenewIQ brings those workflows together, surfaces upcoming renewal and overdue-payment risks, and creates an audit trail for important business actions.

## Multi-Tenant Architecture

```text
Recruiter / business user
          â”‚
          â–¼
 React SPA â”€â”€ Nginx (/api proxy) â”€â”€ Spring Boot API
                                      â”‚       â”‚
                                  PostgreSQL  Redis
                                      â”‚
                               Flyway migrations
```

Every business record is associated with a `tenant_id`. Login issues a JWT containing the tenant and role; the backend filter installs that tenant in `TenantContext`, and tenant-aware services scope reads and writes to it. The local Compose setup includes Redis for the platform's supporting infrastructure; database-backed ShedLock coordinates scheduled work across application instances.

## Tech Stack

- **Frontend:** React 18, Vite, Nginx
- **Backend:** Java 21, Spring Boot 3, Spring Web, Spring Security, Spring Data JPA, Validation
- **Data:** PostgreSQL 16, Flyway, Redis 7, ShedLock
- **Billing and files:** idempotent payment webhook handling, OpenPDF invoices, optional Amazon S3 storage
- **AI:** Gemini 2.5 Flash structured insight generation with deterministic local fallback rules
- **Delivery:** Docker multi-stage builds, Docker Compose, GitHub Actions, Amazon ECR, AWS EC2/RDS/S3

## Engineering Highlights

- **JWT tenant isolation:** JWT claims carry `tenant_id` and `role`; the request filter sets and clears `TenantContext`, and service queries scope data by that tenant.
- **Idempotent payments:** `transaction_id` has a unique database constraint, and webhook inserts use conflict-safe persistence to avoid double-recording provider retries.
- **Distributed renewal jobs:** ShedLock uses PostgreSQL to coordinate scheduled reminders and automatic renewal invoices across backend instances.
- **Auditable changes:** Spring AOP `@Auditable` records create, update, cancellation, deletion, and payment actions in the tenant's activity log.
- **AI retention insights:** Gemini can generate structured churn-risk and upsell insights. When the key is absent or the API is unavailable, deterministic rules still produce useful demo insights.
- **Recruiter demo controls:** the UI includes a one-click FitPro Gym demo login, an interactive renewal-cycle trigger, live AI insight generation, invoice PDF downloads, and a dashboard activity feed.

## Run Locally with Docker

Docker Compose starts PostgreSQL, Redis, the backend, and the Nginx-served frontend. The first backend startup runs Flyway migrations and seeds FitPro Gym when the database is empty.

In a Bash-compatible shell, the complete setup is:

```bash
cp .env.example .env && docker compose up --build
```

In PowerShell:

```powershell
Copy-Item .env.example .env; docker compose up --build
```

Open [http://localhost](http://localhost). The backend health endpoint is [http://localhost:8080/actuator/health](http://localhost:8080/actuator/health).

**Demo login:** `admin@fitpro.gym` / `demo123`.

`GEMINI_API_KEY` is optional for local use. Without it, the backend uses the rule-based insight analyzer. Set `AWS_S3_ENABLED=true`, `AWS_S3_BUCKET`, and `AWS_REGION` to store generated invoice PDFs in S3; otherwise the API streams the generated PDF directly.

## AWS EC2, RDS, and S3 Deployment

1. Create an Amazon ECR repository for the backend and another for the frontend. Create a PostgreSQL 16 RDS database in a private subnet and allow database access from the EC2 instance security group. Create an S3 bucket for invoice PDFs.
2. Launch an EC2 instance with Docker Engine and the Docker Compose plugin. Attach an instance profile that can pull from the two ECR repositories and write invoice objects to the S3 bucket. Keep RDS private and expose the application through an HTTPS load balancer or reverse proxy.
3. Configure GitHub Actions repository variables: `AWS_REGION`, `ECR_BACKEND_REPOSITORY`, `ECR_FRONTEND_REPOSITORY`, `EC2_HOST`, and `EC2_USER`. Configure secrets: `AWS_ROLE_TO_ASSUME` (an IAM role trusted by this GitHub repository) and `EC2_SSH_KEY`. The workflow uses GitHub OIDC for short-lived AWS credentials.
4. Place `docker-compose.aws.yml` and an EC2 `.env` file in `/opt/renewiq`. Set `COMPOSE_FILE=docker-compose.aws.yml`, the RDS `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`, `JWT_SECRET`, `AWS_S3_BUCKET`, `AWS_REGION`, and the ECR image names:

   ```dotenv
   COMPOSE_FILE=docker-compose.aws.yml
   SPRING_DATASOURCE_URL=jdbc:postgresql://your-rds-endpoint:5432/renewiq
   SPRING_DATASOURCE_USERNAME=renewiq_app
   SPRING_DATASOURCE_PASSWORD=use-a-managed-secret
   JWT_SECRET=use-a-long-random-production-secret
   AWS_S3_ENABLED=true
   AWS_S3_BUCKET=your-renewiq-invoice-bucket
   AWS_REGION=ap-south-1
   BACKEND_IMAGE=123456789012.dkr.ecr.ap-south-1.amazonaws.com/renewiq-backend:latest
   FRONTEND_IMAGE=123456789012.dkr.ecr.ap-south-1.amazonaws.com/renewiq-frontend:latest
   APP_CORS_ORIGINS=https://renewiq.example.com
   ```

5. Configure the EC2 security group to accept web traffic only from the HTTPS load balancer. The frontend Nginx container serves the SPA and proxies `/api/` to the backend service on the private Compose network. The AWS Compose variant does not start a local PostgreSQL container; the backend runs Flyway against RDS.
6. Push to `main` or start the **Test, Publish, and Deploy RenewIQ** workflow manually. GitHub Actions runs backend tests with a temporary PostgreSQL service, runs the frontend build, publishes versioned and `latest` images to ECR, then connects to EC2 and runs `docker compose pull` followed by `docker compose up -d`.

Use AWS Secrets Manager or another managed secret store for production database credentials and signing keys. Rotate the sample local secrets before any deployment.

## Environment Variables

See [.env.example](.env.example) for local Compose defaults and the full list. Production must provide `JWT_SECRET`, database credentials, and deployment image names. `GEMINI_API_KEY` and S3 are optional application integrations; AWS deployments normally enable S3 and use the EC2 instance role instead of static AWS keys.

## API Overview

Authentication: `/api/auth/register`, `/api/auth/login`, `/api/auth/me`. Tenant business APIs cover dashboard, customers, plans, subscriptions, invoices, payments, renewals, analytics, activities, AI insights, and the manual renewal-cycle trigger. The payment provider webhook is `/api/webhooks/payments`; actuator health is `/actuator/health`.

