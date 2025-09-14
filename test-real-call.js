// Test the complete ElevenLabs + Twilio integration with a real phone number
require('dotenv').config();

async function testRealCall() {
  console.log('🚀 Testing Complete ElevenLabs + Twilio Integration...');
  console.log('📞 This will make a REAL call to the specified number');
  
  // Replace with your actual phone number for testing
  const testPhoneNumber = '+1234567890'; // CHANGE THIS TO YOUR PHONE NUMBER
  
  console.log('⚠️  WARNING: This will make a real call to:', testPhoneNumber);
  console.log('Press Ctrl+C to cancel, or wait 5 seconds to continue...');
  
  // Wait 5 seconds
  await new Promise(resolve => setTimeout(resolve, 5000));
  
  try {
    console.log('📞 Making real call...');
    
    const response = await fetch('http://localhost:3000/api/elevenlabs-call', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ phoneNumber: testPhoneNumber }),
    });

    const data = await response.json();
    
    console.log('Response Status:', response.status);
    console.log('Response Data:', JSON.stringify(data, null, 2));
    
    if (response.ok) {
      console.log('✅ REAL CALL INITIATED SUCCESSFULLY!');
      console.log('📱 Answer your phone to speak with Buddhi Voice AI!');
      console.log('🤖 The AI agent will handle the conversation automatically');
    } else {
      console.log('❌ Call failed:', data.error);
    }
    
  } catch (error) {
    console.error('❌ Network error:', error.message);
  }
}

testRealCall();
