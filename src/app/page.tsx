'use client';

import { useState } from 'react';

interface ConversationMessage {
  id: string;
  speaker: 'user' | 'ai' | 'system';
  text: string;
  timestamp: Date;
}

export default function Home() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isCalling, setIsCalling] = useState(false);
  const [conversation, setConversation] = useState<ConversationMessage[]>([]);

  // Format phone number as user types
  const formatPhoneNumber = (value: string) => {
    // Remove all non-numeric characters
    const cleaned = value.replace(/\D/g, '');
    
    // Add + if it starts with 1 (US/Canada)
    if (cleaned.length > 0 && !value.startsWith('+')) {
      return '+' + cleaned;
    }
    
    return value;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhoneNumber(formatted);
  };

  const handleMakeCall = async () => {
    if (!phoneNumber.trim()) {
      alert('Please enter a phone number');
      return;
    }

    setIsCalling(true);
    
    try {
      // Call the ElevenLabs API
      const response = await fetch('/api/elevenlabs-call', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ phoneNumber: phoneNumber.trim() }),
      });

      const data = await response.json();

      if (response.ok) {
        // Add initial AI message to conversation
        addMessage('ai', 'Call initiated! Buddhi Voice AI assistant will connect with you shortly.');
        
        // Add a message about the call status
        addMessage('system', `Call ID: ${data.callId} | Status: ${data.status} | Agent: ${data.agentName}`);
      } else {
        // Handle API errors
        addMessage('system', `Error: ${data.error}`);
        alert(`Failed to make call: ${data.error}`);
      }
    } catch (error) {
      console.error('Error making call:', error);
      addMessage('system', 'Network error occurred while making the call.');
      alert('Network error occurred while making the call.');
    } finally {
      setIsCalling(false);
    }
  };

  const addMessage = (speaker: 'user' | 'ai' | 'system', text: string) => {
    const newMessage: ConversationMessage = {
      id: Date.now().toString(),
      speaker,
      text,
      timestamp: new Date()
    };
    setConversation(prev => [...prev, newMessage]);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-indigo-600 dark:text-indigo-400 mb-4">
            Buddhi Voice
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Experience intelligent voice conversations with our AI-powered assistant powered by ElevenLabs
          </p>
          <div className="mt-4 px-4 py-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-lg">
            <span className="font-semibold">✅ ElevenLabs Integration Active</span> - Real AI conversations
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-4xl mx-auto">
          {/* Phone Input Section */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 mb-8">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                Start a Voice Conversation
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Enter a phone number to begin your AI-powered voice call
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="tel"
                value={phoneNumber}
                onChange={handlePhoneChange}
                placeholder="+1234567890"
                className="flex-1 px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                disabled={isCalling}
              />
              <button
                onClick={handleMakeCall}
                disabled={isCalling || !phoneNumber.trim()}
                className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-400 text-white font-semibold rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
              >
                {isCalling ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Calling...
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    Make Call
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Conversation Log */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-6 text-center">
              Conversation Log
            </h3>
            
            {conversation.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <p className="text-gray-500 dark:text-gray-400">
                  No conversation yet. Make a call to start chatting!
                </p>
              </div>
            ) : (
              <div className="space-y-4 max-h-96 overflow-y-auto">
                {conversation.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${
                      message.speaker === 'user' 
                        ? 'justify-end' 
                        : message.speaker === 'system'
                        ? 'justify-center'
                        : 'justify-start'
                    }`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        message.speaker === 'user'
                          ? 'bg-indigo-600 text-white'
                          : message.speaker === 'system'
                          ? 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 border border-yellow-300 dark:border-yellow-700'
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-medium opacity-75">
                          {message.speaker === 'user' 
                            ? 'You' 
                            : message.speaker === 'system'
                            ? 'System'
                            : 'Buddhi AI'
                          }
                        </span>
                        <span className="text-xs opacity-60">
                          {message.timestamp.toLocaleTimeString()}
                        </span>
                      </div>
                      <p className="text-sm">{message.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
        </div>
      </main>

        {/* Footer */}
        <footer className="text-center mt-12 text-gray-500 dark:text-gray-400">
          <p>&copy; 2024 Buddhi Voice. Powered by AI technology.</p>
      </footer>
      </div>
    </div>
  );
}
