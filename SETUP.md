# Buddhi Voice - Twilio Integration Setup

## 🚀 Quick Start for Local Development

### Prerequisites
- Node.js 18+ installed
- Twilio account with phone number
- ngrok (for webhook testing)

### 1. Environment Setup
Your `.env` file is already configured with:
```
TWILIO_ACCOUNT_SID=ACf511c147392551501d5897c5694b44bb
TWILIO_AUTH_TOKEN=6253ffd99c5566c709784703ba001e7b
TWILIO_NUMBER=+16163104535
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start Development Server
```bash
npm run dev
```

### 4. Setup ngrok for Webhooks (Required for Twilio)
Since Twilio needs to reach your local server for webhooks, you need ngrok:

1. Install ngrok: https://ngrok.com/download
2. In a new terminal, run:
   ```bash
   ngrok http 3000
   ```
3. Copy the HTTPS URL (e.g., `https://abc123.ngrok.io`)
4. Update your `.env` file:
   ```
   NEXT_PUBLIC_BASE_URL=https://abc123.ngrok.io
   ```

### 5. Test the Application
1. Open http://localhost:3000
2. Enter a phone number (e.g., your own number for testing)
3. Click "Make Call"
4. Answer the call to hear the AI assistant

## 📱 How It Works

1. **Frontend**: User enters phone number and clicks "Make Call"
2. **API Route**: `/api/make-call` initiates Twilio outbound call
3. **TwiML Webhook**: `/api/voice` handles call responses and provides TwiML
4. **Status Updates**: `/api/call-status` tracks call events
5. **Conversation Log**: Real-time display of call status and messages

## 🔧 API Endpoints

- `POST /api/make-call` - Initiates outbound call
- `POST /api/voice` - TwiML webhook for call handling
- `POST /api/call-status` - Call status updates

## 🛠️ Customization

### Modify AI Responses
Edit `src/app/api/voice/route.ts` to change the AI assistant's responses.

### Add More TwiML Features
The TwiML response can include:
- `<Say>` - Text-to-speech
- `<Gather>` - Collect user input
- `<Record>` - Record audio
- `<Dial>` - Transfer calls
- `<Hangup>` - End calls

### Phone Number Validation
Current validation accepts international format. Modify the regex in `/api/make-call/route.ts` for specific requirements.

## 🚨 Important Notes

- **Local Development Only**: This setup is for local testing
- **ngrok Required**: Twilio webhooks need a public URL
- **Phone Number Format**: Use international format (+1234567890)
- **Rate Limits**: Be mindful of Twilio rate limits during testing

## 🔍 Troubleshooting

### Call Not Connecting
1. Verify ngrok is running and URL is correct
2. Check Twilio credentials in `.env`
3. Ensure phone number format is correct
4. Check browser console for errors

### Webhook Not Receiving
1. Verify ngrok HTTPS URL is accessible
2. Check Twilio webhook URL configuration
3. Review server logs for webhook requests

### Environment Variables
Make sure all required environment variables are set:
- `TWILIO_ACCOUNT_SID`
- `TWILIO_AUTH_TOKEN` 
- `TWILIO_NUMBER`
- `NEXT_PUBLIC_BASE_URL` (ngrok URL)
