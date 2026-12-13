# Database schema

Tables use on-demand DynamoDB billing. `Users(userId)`, `GatePasses(passId)`, `Events(eventId)`, `Registrations(registrationId)`, and `Attendance(attendanceId)` are the baseline resources in SAM. The next migration adds `AttendanceSessions(sessionId)`, `AttendanceRecords(recordId)`, `VerificationLogs(verificationId)`, and `Notifications(notificationId)` or equivalent single-table entities. Production keys should add GSIs for owner/date, event/status, and student/course lookups; scans require a conditional write on `(tokenId, action, date)` to prevent duplicates.
