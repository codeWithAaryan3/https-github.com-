## Gmail Integration (n8n)
1. In Google Cloud Console:
   - Enable Gmail API.
   - Set redirect URI to: `https://n8n.io/oauth2-redirect`
   - Get Client ID and Secret.

2. In n8n:
   - Create new credentials for Gmail OAuth2.
   - Use Gmail node → Send Email:
     - To: fixed or dynamic email
     - Subject: "Summary Report from WhatsApp Bot"
     - Body: `{{$json["summaryResult"]}}`

3. Use in workflows after summarization.