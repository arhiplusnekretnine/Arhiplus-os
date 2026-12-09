# Arhiplus OS — Local Pilot Setup (Windows)

This guide prepares the Windows workstation for a **fictional-data evaluation only**. It does not deploy production services.

## 1. Prepare Windows
1. Use a supported, updated Windows 11 installation.
2. Open PowerShell as Administrator and run:
   `wsl --install`
3. Restart Windows if requested.
4. Open the installed Linux distribution and create its Linux username/password.
5. Update WSL:
   `wsl --update`
6. Confirm WSL 2:
   `wsl --status`

If WSL is already installed, do not reinstall it; update and verify it.

## 2. Install Docker Desktop
1. Install Docker Desktop for Windows from the official Docker website: https://docs.docker.com/desktop/setup/install/windows-install/
2. In Docker Desktop settings, enable the WSL 2 based engine.
3. Under Resources / WSL Integration, enable integration for the Linux distribution used above.
4. Start Docker Desktop and wait until it reports that the engine is running.

In the Linux/WSL terminal, verify:
```bash
docker --version
docker compose version
docker info
```

If these commands fail, stop and fix Docker/WSL integration before continuing.

## 3. Resource check
Start with the CRM only. Do not start CRM, OCR archive, automation, and other services simultaneously on an unknown workstation.

Activepieces' documented full Docker Compose deployment calls for at least 2 vCPU and 4 GB RAM; Paperless-ngx OCR can also be CPU- and storage-intensive. Check available RAM, CPU, and disk space before adding later services.

## 4. Start the central Arhiplus dashboard
From the repository root in WSL/Linux:
\`\`\`bash
docker compose up -d homepage
docker compose ps
\`\`\`
Open \`http://localhost:3000\`. The dashboard is bound to loopback only. It is a navigation page, not a login system for the linked applications. Full details: [Local dashboard](LOCAL-DASHBOARD.md).

## 5. CRM evaluation
Use the official Frappe CRM Docker development instructions:
https://docs.frappe.io/crm/introduction/installation

The documented development setup downloads the official `docker-compose.yml` and `init.sh` from the Frappe CRM repository and starts it with Docker Compose. Follow the current official instructions rather than copying an old compose file from this repository.

The documentation currently describes the local evaluation URL as:
`http://crm.localhost:8000/crm`

It also documents demo credentials for the development setup. Treat those credentials as public demo credentials:
- Use only on the isolated local test instance.
- Never expose the instance to the internet or an untrusted LAN.
- Change/remove demo credentials before any shared test.
- Never use demo credentials in production.

## 6. First fictional-data test
Create only fictional records:
- Lead: Test Kupac, +387600000001, source Website.
- Requirement: fictional apartment, Mostar, 60–75 m², budget 150,000 KM.
- Assign the lead to a test agent.
- Create a follow-up task.
- Confirm activity history and role permissions.

Do not use a real person's name, phone, email, property, contract, identity document, or financial information.

## 7. Stop conditions
Stop before entering real data if:
- The repository is still public.
- Docker ports are reachable from an untrusted network.
- Staff roles and permissions are not tested.
- Backups and restore are not demonstrated.
- No approved production host, access method, privacy/retention process, and local legal/AML review exist.

## 8. Production is a separate project step
A workstation pilot is not a 24/7 business system. For production, approve a Linux VPS, budget, domain, data region, secure access gateway, backup destination, monitoring, and maintenance owner first.
