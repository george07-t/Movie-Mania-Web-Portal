'use client';

import { useEffect, useState } from 'react';
import { useChatStore } from '@/store/chatStore';
import apiClient from '@/lib/api-client';
import MessageList from './MessageList';
import ChatInput from './ChatInput';
import ChatHeader from './ChatHeader';
import ErrorAlert from './ErrorAlert';
import type { ChatMessage } from '@/types/api';

export default function ChatContainer() {
  const {
    sessionId,
    messages,
    isLoading,
    error,
    setSessionId,
    addMessage,
    setMessages,
    setLoading,
    setError,
    clearChat,
    resetSession,
  } = useChatStore();

  const [isInitialized, setIsInitialized] = useState(false);
  const [isWarmingUp, setIsWarmingUp] = useState(false);
  const [connectionAttempts, setConnectionAttempts] = useState(0);

  // Initialize or restore session
  useEffect(() => {
    const initializeChat = async () => {
      try {
        setIsWarmingUp(true);
        setConnectionAttempts(prev => prev + 1);
        
        // Check API health (may take time on cold start)
        await apiClient.healthCheck();
        setIsWarmingUp(false);
        
        // If we have a session ID but no messages, try to restore
        if (sessionId && messages.length === 0) {
          try {
            const restoredMessages = await apiClient.getSessionMessages(sessionId);
            setMessages(restoredMessages);
          } catch (err) {
            console.error('Failed to restore session:', err);
            // Session might be expired, reset it
            resetSession();
          }
        }
        
        setIsInitialized(true);
        setConnectionAttempts(0);
      } catch (err) {
        console.error('Failed to connect to API:', err);
        setIsWarmingUp(false);
        
        // After 3 attempts, allow user to proceed anyway
        if (connectionAttempts >= 2) {
          setIsInitialized(true);
          setError('Could not connect to the server. It may be starting up (cold start can take 1-2 minutes). You can try sending a message anyway.');
        } else {
          setError('Connecting to server... This may take 1-2 minutes on first load. Retrying...');
          // Retry after a short delay
          setTimeout(() => {
            initializeChat();
          }, 3000);
        }
      }
    };

    if (!isInitialized) {
      initializeChat();
    }
  }, []);

  const handleSendMessage = async (content: string) => {
    if (!content.trim()) return;

    // Add user message immediately
    const userMessage: ChatMessage = {
      role: 'user',
      content,
      timestamp: new Date().toISOString(),
    };
    addMessage(userMessage);
    setLoading(true);
    setError(null);

    try {
      // Send to API
      const response = await apiClient.sendMessage({
        message: content,
        session_id: sessionId || undefined,
      });

      // Update session ID if new
      if (!sessionId) {
        setSessionId(response.session_id);
      }

      // Add assistant response
      const assistantMessage: ChatMessage = {
        role: 'assistant',
        content: response.response,
        timestamp: response.timestamp,
      };
      addMessage(assistantMessage);
    } catch (err: any) {
      console.error('Failed to send message:', err);
      
      let errorMessage = 'Failed to send message. Please try again.';
      
      if (err.status === 429) {
        errorMessage = 'Rate limit exceeded. Please wait a moment before sending another message.';
      } else if (err.status === 500) {
        errorMessage = 'Server error. Please try again later.';
      } else if (err.code === 'ECONNABORTED' || err.message?.includes('timeout')) {
        errorMessage = 'Request timed out. The server might be waking up from cold start. Please try again.';
      } else if (err.message?.includes('Network Error')) {
        errorMessage = 'Network error. The server might be starting up. Please wait a moment and try again.';
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = async () => {
    if (!sessionId) return;

    try {
      await apiClient.resetSession(sessionId);
      clearChat();
      setError(null);
    } catch (err) {
      console.error('Failed to reset session:', err);
      setError('Failed to reset session.');
    }
  };

  const handleClear = () => {
    clearChat();
    setError(null);
  };

  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-50 dark:bg-gray-900">
        <div className="text-center max-w-md px-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400 mb-2">
            {isWarmingUp ? 'Waking up the server...' : 'Connecting to Movie Mania...'}
          </p>
          {isWarmingUp && (
            <>
              <p className="text-sm text-gray-500 dark:text-gray-500 mb-4">
                First time connection may take up to 1-2 minutes due to serverless cold start. 
                Please be patient... ☕
              </p>
              <div className="mt-4 space-y-2 text-xs text-gray-400">
                <p>⏳ Attempt {connectionAttempts + 1}/3</p>
                <p className="text-blue-500">💡 Render free tier wakes up from sleep...</p>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-900">
      <ChatHeader
        sessionId={sessionId}
        messageCount={messages.length}
        onReset={handleReset}
        onClear={handleClear}
      />

      {error && <ErrorAlert message={error} onDismiss={() => setError(null)} />}

      <MessageList messages={messages} isLoading={isLoading} />

      <ChatInput onSendMessage={handleSendMessage} disabled={isLoading} />
    </div>
  );
}
