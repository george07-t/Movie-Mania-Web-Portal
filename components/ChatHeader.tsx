'use client';

import { RefreshCw, Trash2, X } from 'lucide-react';

interface ChatHeaderProps {
  sessionId: string | null;
  messageCount: number;
  onReset: () => void;
  onClear: () => void;
  onClose?: () => void;
}

export default function ChatHeader({
  sessionId,
  messageCount,
  onReset,
  onClear,
  onClose,
}: ChatHeaderProps) {
  return (
    <div className="border-b dark:border-gray-700 p-4 bg-white dark:bg-gray-900">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-gray-100">
            Movie Mania Chat 🎬
          </h1>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            {sessionId ? (
              <>
                Session: {sessionId.slice(0, 8)}... | {messageCount} messages
              </>
            ) : (
              'No active session'
            )}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={onReset}
            disabled={!sessionId}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition-colors duration-200"
            title="Reset session"
          >
            <RefreshCw className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>

          <button
            onClick={onClear}
            disabled={messageCount === 0}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition-colors duration-200"
            title="Clear messages"
          >
            <Trash2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>

          {onClose && (
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg
                         transition-colors duration-200 lg:hidden"
              title="Close chat"
            >
              <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
