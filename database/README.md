# Database blueprint

This Prisma schema is the proposed normalized PostgreSQL model for the new Arhiplus OS. It is not deployed and is not connected to the old Arhiplus Neon project.

## First setup after owner approval
1. Create a NEW database/project in the approved region or choose an approved managed PostgreSQL host.
2. Put DATABASE_URL in a private local environment file / secret manager.
3. Install Prisma CLI and client in the application package.
4. Run prisma validate, generate a migration, review it, then apply only to the new project.
5. Add tenant/organization isolation if the system will serve more than one legal entity.
6. Add application-level record authorization, MFA, audit retention, backup and restore tests before real data.

The schema separates contacts, roles, properties, facts, mandates, buyer requirements, leads, activities, tasks, viewings, offers, transactions, documents, AML cases, media lineage, publications, integrations, approvals, audit, commission, messages and campaigns.

Important: Prisma schema alone does not implement authorization. Sensitive AML/KYC files belong in private object storage and access must be enforced by server routes, not by hiding UI buttons.
