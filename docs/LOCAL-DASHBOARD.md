# Arhiplus OS — Local Dashboard

## What this provides
A local Homepage dashboard at http://localhost:3000 with navigation links for the Arhiplus CRM, document archive, automation, and project-bureau workspace.

The dashboard is a navigation layer only. It does not store CRM data, authenticate users to the linked applications, or replace their own access controls.

## Requirements
- Docker Desktop with WSL2 integration.
- Run commands from the repository root in a WSL/Linux terminal.
- The CRM must be installed separately by following [the CRM's official instructions](https://docs.frappe.io/crm/introduction/installation).

## Start
From the repository root:
```bash
docker compose up -d homepage
docker compose ps
docker compose logs -f homepage
```

Open:
`http://localhost:3000`

Stop:
```bash
docker compose stop homepage
```

Remove the container (configuration remains in the repository):
```bash
docker compose rm -f homepage
```

## Local network safety
- Compose binds Homepage to `127.0.0.1`, not all network interfaces.
- Do not change the binding to `0.0.0.0` for convenience.
- Do not publish the dashboard or internal app ports to the internet.
- Homepage's host allow-list is deliberately restricted to localhost.
- Each linked application must enforce its own login and permissions.
- Do not mount the Docker socket into Homepage.

## Current link status
CRM uses the local Frappe CRM development URL. Document archive and automation links are placeholders until those modules are deployed. The project-bureau link is currently a company website placeholder, not a working internal module.

## Production warning
This compose file uses a moving `latest` image for a local disposable pilot. Before production, pin a tested Homepage version or digest, configure authenticated access, TLS, a reverse proxy/VPN, monitoring, backups where applicable, and a maintenance process. Do not expose the local pilot as a public service.
