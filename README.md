# GateFlow

GateFlow is a Smart Campus Access, Digital Invitation, and Attendance Management Platform. It combines QR gate passes, event RSVP/check-in, academic attendance, security verification, and administration into one responsive workspace.

## Implemented

- React + Vite dashboard with Student, Security, Event Organizer, and Administrator roles.
- Local demo mode with browser persistence, sample users, gate-pass requests, QR generation, manual token verification, event RSVP, organizer event creation, and attendance records.
- Modular JavaScript Lambda handlers for authentication integration, gate passes, events, attendance, and verification.
- AWS SAM template for Cognito, API Gateway, Lambda, DynamoDB, S3, and least-privilege starter policies.

The browser demo is independent of AWS and marked as local demo data. Production QR verification must use server-side token validation.

## Local development

```powershell
cd frontend
npm install
npm run dev
```

Run checks with `npm run lint` and `npm run build`. Use the “View as” switcher to explore each role. Data persists in localStorage.

## Repository map

- `frontend/` — Vite application and local demo experience.
- `backend/` — Lambda handlers and shared validation/response helpers.
- `infrastructure/aws/` — SAM/CloudFormation deployment preparation.
- `docs/` — architecture, data model, API, service map, and deployment notes.

## AWS deployment later

AWS access is pending internal verification, so this project does not log in, request credentials, deploy resources, or claim deployment success. When approved, validate and deploy the SAM template with `sam validate`, `sam build`, and `sam deploy --guided` after reviewing GSIs, WAF/rate limits, alarms, retention, and Cognito role claims.

## Roadmap

1. Connect Cognito sign-in and API Gateway JWT authorization.
2. Add DynamoDB repositories and conditional writes for idempotent scans.
3. Enable html5-qrcode camera scanning in the security flow.
4. Add audit exports, notifications, geofencing, and operational alarms.

See [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), [docs/API_DOCUMENTATION.md](docs/API_DOCUMENTATION.md), and [infrastructure/aws/README.md](infrastructure/aws/README.md).
