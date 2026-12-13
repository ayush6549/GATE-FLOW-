# Architecture

GateFlow has a React/Vite client with a local demo store and an AWS mode backed by Cognito JWTs, API Gateway, Lambda, DynamoDB, and S3. QR payloads are opaque random tokens; production verification reads the token server-side and records an idempotent scan. The UI intentionally labels local data and never pretends AWS is connected.

## Campus Trust Engine

`frontend/src/services/campusTrustEngine.js` and `backend/shared/campusTrust.js` implement the same ordered checks: token presence, revocation, expiration, approval, duplicate action, location boundary, attendance session, and event registration. Every result has `status`, `reason`, `timestamp`, `recordId`, `verificationType`, and `actionTaken`. Standard statuses include `VALID`, `INVALID_TOKEN`, `EXPIRED`, `REVOKED`, `NOT_APPROVED`, `DUPLICATE`, `LOCATION_MISMATCH`, `SESSION_CLOSED`, and `NOT_REGISTERED`.

The local browser can request location permission for future campus-boundary checks, but GPS alone is not treated as proof of physical presence. Production enforcement remains server-side and must add conditional DynamoDB writes for idempotency plus durable verification audit records.

Backend handlers now have explicit role boundaries and domain repositories. `InMemoryRepository` keeps local handler tests deterministic; `DynamoRepository` defines the AWS document-client adapter with keyed reads, updates, queries, and conditional puts. Before deployment, handlers must select the Dynamo adapter through environment configuration and replace process-local audit state with `VerificationLogsTable` writes.
