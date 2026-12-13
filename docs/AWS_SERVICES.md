# AWS services

Cognito authenticates users and supplies role claims. API Gateway exposes the REST surface. Lambda contains modular domain handlers. DynamoDB stores operational records. S3 is reserved for event assets. CloudWatch receives Lambda/API logs and alarms. Least-privilege table policies belong on each function; credentials are never stored in source.
