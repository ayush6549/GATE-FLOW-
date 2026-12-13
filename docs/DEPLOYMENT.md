# Deployment

Local: `cd frontend`, `npm install`, `npm run dev`. Production preparation: install AWS SAM CLI, configure a named AWS profile only when account access is approved, run `sam validate --template-file infrastructure/aws/template.yaml`, then `sam build` and `sam deploy --guided`. Do not commit `.env` or generated secrets. AWS access is intentionally not attempted by this project generation.
