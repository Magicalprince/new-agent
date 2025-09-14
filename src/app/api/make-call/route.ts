import { NextRequest, NextResponse } from 'next/server';
import twilio from 'twilio';

// Initialize Twilio client
const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export async function POST(request: NextRequest) {
  try {
    // Debug: Check environment variables
    console.log('Environment check:', {
      hasAccountSid: !!process.env.TWILIO_ACCOUNT_SID,
      hasAuthToken: !!process.env.TWILIO_AUTH_TOKEN,
      hasTwilioNumber: !!process.env.TWILIO_NUMBER,
      hasBaseUrl: !!process.env.NEXT_PUBLIC_BASE_URL,
      accountSid: process.env.TWILIO_ACCOUNT_SID?.substring(0, 10) + '...',
      twilioNumber: process.env.TWILIO_NUMBER,
      baseUrl: process.env.NEXT_PUBLIC_BASE_URL
    });

    // Validate environment variables
    if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN || !process.env.TWILIO_NUMBER) {
      console.error('Missing Twilio environment variables');
      return NextResponse.json(
        { error: 'Twilio configuration missing. Please check environment variables.' },
        { status: 500 }
      );
    }

    const { phoneNumber } = await request.json();

    // Validate phone number
    if (!phoneNumber || phoneNumber.trim() === '') {
      return NextResponse.json(
        { error: 'Phone number is required' },
        { status: 400 }
      );
    }

    // Basic phone number validation (you can enhance this)
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    if (!phoneRegex.test(phoneNumber.replace(/\s/g, ''))) {
      return NextResponse.json(
        { error: 'Invalid phone number format' },
        { status: 400 }
      );
    }

    // For local development, we'll use ngrok or localhost URL
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    const webhookUrl = `${baseUrl}/api/voice`;

    console.log('Making call with:', {
      to: phoneNumber,
      from: process.env.TWILIO_NUMBER,
      webhookUrl
    });

    // Make the outbound call
    const call = await client.calls.create({
      to: phoneNumber,
      from: process.env.TWILIO_NUMBER,
      url: webhookUrl, // TwiML webhook URL
      method: 'POST',
      statusCallback: `${baseUrl}/api/call-status`, // Optional: for call status updates
      statusCallbackEvent: ['initiated', 'ringing', 'answered', 'completed'],
      statusCallbackMethod: 'POST'
    });

    console.log('Call created successfully:', call.sid);

    return NextResponse.json({
      success: true,
      callSid: call.sid,
      status: call.status,
      message: 'Call initiated successfully'
    });

  } catch (error) {
    console.error('Error making call:', error);
    
    // Handle specific Twilio errors
    if (error instanceof Error) {
      return NextResponse.json(
        { error: `Failed to make call: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
