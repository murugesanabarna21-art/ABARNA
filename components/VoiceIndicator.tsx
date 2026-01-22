
import React from 'react';

interface VoiceIndicatorProps {
  isListening: boolean;
}

export const VoiceIndicator: React.FC<VoiceIndicatorProps> = ({ isListening }) => {
  if (!isListening) return null;

  return (
    <div className="flex items-center gap-1 justify-center py-2">
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="w-1 bg-emerald-500 rounded-full animate-bounce"
          style={{
            height: `${Math.random() * 20 + 10}px`,
            animationDelay: `${i * 0.1}s`,
            animationDuration: '0.6s'
          }}
        />
      ))}
      <span className="ml-2 text-emerald-600 font-medium text-sm">Listening...</span>
    </div>
  );
};
