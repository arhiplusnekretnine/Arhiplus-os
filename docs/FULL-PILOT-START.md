# Full local pilot — Windows / WSL

When the workstation is ready, run from the repository root in WSL:

    bash scripts/start-agency-pilot.sh

The script creates local secrets only if both Paperless and Activepieces secret files are absent, then starts Homepage, Paperless-ngx, Activepieces and the separate Frappe CRM development stack. If only one secret file exists it stops rather than overwriting anything.

Open:
- Homepage: http://localhost:3000
- Paperless: http://localhost:8001
- Activepieces: http://localhost:8080
- Frappe CRM: http://crm.localhost:8000/crm

Use fictional data only. Change the Frappe development password immediately. This is a workstation pilot, not a production service. Do not expose ports or create a public tunnel.
