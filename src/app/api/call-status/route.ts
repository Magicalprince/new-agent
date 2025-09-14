import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    // Parse the form data from Twilio status callback
    const formData = await request.formData();
    const callSid = formData.get('CallSid') as string;
    const callStatus = formData.get('CallStatus') as string;
    const from = formData.get('From') as string;
    const to = formData.get('To') as string;
    const duration = formData.get('CallDuration') as string;
    const timestamp = formData.get('Timestamp') as string;

    console.log('Call status update:', {
      callSid,
      callStatus,
      from,
      to,
      duration,
      timestamp
    });

    // Here you can store the call status in a database
    // For now, we'll just log it
    // In a real application, you might want to:
    // 1. Store in database
    // 2. Send real-time updates to frontend via WebSocket
    // 3. Update conversation log

    // Return success response
    return NextResponse.json({
      success: true,
      message: 'Status update received'
    });

  } catch (error) {
    console.error('Error processing call status:', error);
    
    return NextResponse.json(
      { error: 'Failed to process status update' },
      { status: 500 }
    );
  }
}
