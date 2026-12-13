# API documentation

Planned authenticated endpoints: `POST /gatepasses`, `PATCH /gatepasses/{id}/approve`, `GET /verification/{token}`, `POST /verification/{tokenId}/exit`, `POST /events`, `POST /events/{id}/registrations`, `POST /events/{id}/check-in`, and `POST /attendance`. JWT roles are `student`, `security`, `organizer`, `faculty`, and `admin`; handlers validate input and authorization before persistence. Verification responses use the Campus Trust Engine contract: `{status, reason, timestamp, recordId, verificationType, actionTaken}`.
