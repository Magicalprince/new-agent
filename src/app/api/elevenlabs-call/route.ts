import { NextRequest, NextResponse } from 'next/server';
import { ElevenLabsClient } from '@elevenlabs/elevenlabs-js';

// Initialize ElevenLabs client
const client = new ElevenLabsClient({
  apiKey: process.env.ELEVENLABS_API_KEY
});

export async function POST(request: NextRequest) {
  try {
    console.log('🚀 ElevenLabs Call API - Starting...');
    
    // Debug: Check environment variables
    console.log('Environment check:', {
      hasApiKey: !!process.env.ELEVENLABS_API_KEY,
      hasAgentId: !!process.env.ELEVENLABS_AGENT_ID,
      hasTwilioNumber: !!process.env.TWILIO_NUMBER,
      agentId: process.env.ELEVENLABS_AGENT_ID,
      twilioNumber: process.env.TWILIO_NUMBER
    });

    // Validate environment variables
    if (!process.env.ELEVENLABS_API_KEY || !process.env.ELEVENLABS_AGENT_ID || !process.env.TWILIO_NUMBER) {
      console.error('❌ Missing ElevenLabs environment variables');
      return NextResponse.json(
        { error: 'ElevenLabs configuration missing. Please check environment variables.' },
        { status: 500 }
      );
    }

    const { phoneNumber } = await request.json();

    // Validate phone number
    if (!phoneNumber || phoneNumber.trim() === '') {
      console.error('❌ Phone number validation failed: Empty phone number');
      return NextResponse.json(
        { error: 'Phone number is required' },
        { status: 400 }
      );
    }

    // Basic phone number validation
    const phoneRegex = /^\+?[1-9]\d{1,14}$/;
    if (!phoneRegex.test(phoneNumber.replace(/\s/g, ''))) {
      console.error('❌ Phone number validation failed: Invalid format', phoneNumber);
      return NextResponse.json(
        { error: 'Invalid phone number format' },
        { status: 400 }
      );
    }

    console.log('📞 Making ElevenLabs outbound call:', {
      to: phoneNumber,
      agentId: process.env.ELEVENLABS_AGENT_ID,
      twilioNumber: process.env.TWILIO_NUMBER
    });

    // Use the provided phone number ID from ElevenLabs
    const phoneNumberId = 'phnum_7801k53xghb4fn5taxq1zk3gvw5n';
    
    console.log('✅ Using ElevenLabs phone number ID:', phoneNumberId);
    console.log('Twilio number:', process.env.TWILIO_NUMBER);

    // Make the outbound call using ElevenLabs Twilio integration
    console.log('📞 Initiating ElevenLabs outbound call...');
    const callResponse = await client.conversationalAi.twilio.outboundCall({
      agentId: process.env.ELEVENLABS_AGENT_ID,
      agentPhoneNumberId: phoneNumberId,
      toNumber: phoneNumber
    });

    console.log('✅ ElevenLabs call initiated successfully:', {
      callId: callResponse.callId,
      status: callResponse.status
    });

    return NextResponse.json({
      success: true,
      callId: callResponse.callId,
      status: callResponse.status,
      message: 'ElevenLabs call initiated successfully',
      agentName: 'Buddhi Voice AI',
      phoneNumber: phoneNumber
    });

  } catch (error) {
    console.error('❌ Error in ElevenLabs call API:', error);
    
    // Handle specific ElevenLabs errors
    if (error instanceof Error) {
      console.error('Error details:', {
        message: error.message,
        name: error.name,
        stack: error.stack
      });
      
      return NextResponse.json(
        { error: `Failed to make ElevenLabs call: ${error.message}` },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: 'Internal server error in ElevenLabs integration' },
      { status: 500 }
    );
  }
}
