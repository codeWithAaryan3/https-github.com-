# WhatsApp-Driven Google Drive Assistant (n8n Workflow)

## Setup

### Twilio Sandbox (for WhatsApp)
1. Create an account at https://www.twilio.com/
2. Enable WhatsApp sandbox.
3. Note the sandbox number and join code.

### Google Drive OAuth
1. Go to Google Cloud Console → APIs & Services.
2. Enable Drive API and create OAuth credentials.
3. Store the credentials in `.env` as `GOOGLE_CREDENTIALS_JSON`.

### Gemini API Setup
1. Get your API key from https://aistudio.google.com/app/apikey
2. Add `GEMINI_API_KEY` to your `.env` file.

## Commands
- `LIST /ProjectX`
- `DELETE /ProjectX/report.pdf`
- `MOVE /ProjectX/report.pdf /Archive`
- `SUMMARY /ProjectX`

## Deployment
Run with Docker:
```
docker run -it --rm -v ~/.n8n:/home/node/.n8n -p 5678:5678 n8nio/n8n
```