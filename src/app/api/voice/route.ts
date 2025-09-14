import { NextRequest, NextResponse } from 'next/server';
import twilio from 'twilio';

// Initialize Twilio client for webhook validation (optional but recommended)
const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export async function POST(request: NextRequest) {
  try {
    // Parse the form data from Twilio webhook
    const formData = await request.formData();
    const callSid = formData.get('CallSid') as string;
    const from = formData.get('From') as string;
    const to = formData.get('To') as string;
    const callStatus = formData.get('CallStatus') as string;

    console.log('Twilio webhook received:', {
      callSid,
      from,
      to,
      callStatus
    });

    // Create TwiML response
    const twiml = new twilio.twiml.VoiceResponse();

    // Add a greeting message
    twiml.say({
      voice: 'alice',
      language: 'en-US'
    }, 'Hello! This is Buddhi Voice AI assistant. How can I help you today?');

    // Add a pause for the user to respond
    twiml.pause({ length: 2 });

    // Add a gather verb to collect user input
    const gather = twiml.gather({
      input: 'speech',
      action: '/api/voice/process',
      method: 'POST',
      speechTimeout: 3,
      timeout: 10,
      language: 'en-US'
    });

    gather.say({
      voice: 'alice',
      language: 'en-US'
    }, 'Please speak your message after the beep.');

    // If no input is received, say goodbye
    twiml.say({
      voice: 'alice',
      language: 'en-US'
    }, 'Thank you for calling Buddhi Voice. Have a great day!');

    // End the call
    twiml.hangup();

    // Return TwiML response
    return new NextResponse(twiml.toString(), {
      status: 200,
      headers: {
        'Content-Type': 'text/xml',
      },
    });

  } catch (error) {
    console.error('Error in voice webhook:', error);
    
    // Return a simple TwiML response in case of error
    const twiml = new twilio.twiml.VoiceResponse();
    twiml.say({
      voice: 'alice',
      language: 'en-US'
    }, 'Sorry, there was an error processing your call. Please try again later.');
    twiml.hangup();

    return new NextResponse(twiml.toString(), {
      status: 200,
      headers: {
        'Content-Type': 'text/xml',
      },
    });
  }
}
