# GateFlow AWS infrastructure

This directory contains deployment preparation only. No AWS login, credential request, or deployment has been performed.

## Prepared resources

- Cognito user pool and public web client.
- API Gateway REST API with Cognito authorizer, access logs, tracing, CORS placeholder, and environment stages.
- Lambda routes for gate-pass creation/approval, QR verification/exit, events, registrations, check-in, and attendance.
- DynamoDB tables for users, gate passes, events, registrations, attendance, attendance sessions, verification logs, and notifications.
- Point-in-time recovery on primary operational tables.
- TTL on attendance sessions, verification logs, and notifications.
- Encrypted, private S3 upload bucket with temporary-upload lifecycle policy.

## Before deployment

Replace the CORS placeholder in `template.yaml`, review table access patterns and GSIs, add production alarms, and confirm that every handler uses the DynamoDB repositories and conditional writes. The current repository still has local/in-memory adapters in the application code.

## Validation commands

Run only after AWS/SAM tooling is approved and available:

```powershell
sam validate --template-file infrastructure/aws/template.yaml
sam build --template-file infrastructure/aws/template.yaml
sam deploy --guided --template-file infrastructure/aws/template.yaml
```

Deployment remains intentionally blocked until AWS access is approved.
