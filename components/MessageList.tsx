'use client';

import { useEffect, useRef } from 'react';
import { format, toZonedTime } from 'date-fns-tz';
import ReactMarkdown from 'react-markdown';
import { User, Bot, Loader2, Film, Search, TrendingUp, Star, Sparkles, Zap } from 'lucide-react';
import type { ChatMessage } from '@/types/api';

interface MessageListProps {
  messages: ChatMessage[];
  isLoading: boolean;
}

export default function MessageList({ messages, isLoading }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages.length === 0 && !isLoading && (
        <div className="flex flex-col items-center justify-center h-full text-center px-4 animate-fade-in">
          <div className="relative mb-6">
            <Bot className="w-20 h-20 text-purple-500 animate-bounce-slow" />
            <Sparkles className="w-6 h-6 text-yellow-400 absolute -top-1 -right-1 animate-pulse" />
          </div>
          
          <h2 className="text-3xl font-bold text-gray-800 dark:text-gray-200 mb-3 animate-slide-up">
            Welcome to Movie Mania! 🎬
          </h2>
          
          <p className="text-gray-600 dark:text-gray-400 max-w-md mb-6 animate-slide-up-delay">
            Ask me anything about movies! I can help you find recommendations,
            get details about specific films, or discover what&apos;s popular.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl w-full mt-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 p-4 rounded-lg border border-blue-200 dark:border-blue-700 animate-slide-up-delay-1 hover:scale-105 transition-transform">
              <Film className="w-8 h-8 text-blue-600 dark:text-blue-400 mb-2" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">Movie Details</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Get cast, plot, ratings, and more</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 p-4 rounded-lg border border-purple-200 dark:border-purple-700 animate-slide-up-delay-2 hover:scale-105 transition-transform">
              <Search className="w-8 h-8 text-purple-600 dark:text-purple-400 mb-2" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">Smart Search</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Find any movie by title or description</p>
            </div>

            <div className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/20 dark:to-pink-800/20 p-4 rounded-lg border border-pink-200 dark:border-pink-700 animate-slide-up-delay-3 hover:scale-105 transition-transform">
              <TrendingUp className="w-8 h-8 text-pink-600 dark:text-pink-400 mb-2" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">Trending Movies</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">See what&apos;s popular right now</p>
            </div>

            <div className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/20 dark:to-amber-800/20 p-4 rounded-lg border border-amber-200 dark:border-amber-700 animate-slide-up-delay-4 hover:scale-105 transition-transform">
              <Star className="w-8 h-8 text-amber-600 dark:text-amber-400 mb-2" />
              <h3 className="font-semibold text-gray-800 dark:text-gray-200 mb-1">Recommendations</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Get personalized movie suggestions</p>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 animate-fade-in-delay">
            <Zap className="w-4 h-4 text-yellow-500" />
            <span>Powered by AI • Just ask me anything!</span>
          </div>
        </div>
      )}

      {messages.map((message, index) => (
        <div
          key={`${message.timestamp}-${index}`}
          className={`flex items-start gap-3 ${
            message.role === 'user' ? 'flex-row-reverse' : ''
          }`}
        >
          <div
            className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
              message.role === 'user'
                ? 'bg-blue-500'
                : 'bg-gradient-to-br from-purple-500 to-pink-500'
            }`}
          >
            {message.role === 'user' ? (
              <User className="w-5 h-5 text-white" />
            ) : (
              <Bot className="w-5 h-5 text-white" />
            )}
          </div>

          <div
            className={`flex-1 max-w-3xl ${
              message.role === 'user' ? 'text-right' : ''
            }`}
          >
            <div
              className={`inline-block px-4 py-2 rounded-lg ${
                message.role === 'user'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100'
              }`}
            >
              {message.role === 'user' ? (
                <p className="whitespace-pre-wrap">{message.content}</p>
              ) : (
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  <ReactMarkdown>{message.content}</ReactMarkdown>
                </div>
              )}
            </div>
            <p className="text-xs text-gray-500 mt-1">
              {format(toZonedTime(new Date(message.timestamp), 'Asia/Dhaka'), 'h:mm a')}
            </p>
          </div>
        </div>
      ))}

      {isLoading && (
        <div className="flex items-start gap-3">
          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <div className="inline-block px-4 py-2 rounded-lg bg-gray-100 dark:bg-gray-800">
              <Loader2 className="w-5 h-5 animate-spin text-gray-600 dark:text-gray-400" />
            </div>
          </div>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
}
