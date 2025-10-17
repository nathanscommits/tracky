import React from 'react';
import type { Tracky, TrackyEmotion } from '../../types/types';

interface TrackyDisplayProps {
  tracky: Tracky;
  emotion: TrackyEmotion;
}

const TrackyDisplay: React.FC<TrackyDisplayProps> = ({ tracky, emotion }) => {
  const getTrackySprite = () => {
    // Placeholder sprites - in a real app, these would be actual sprite sheets
    const baseStyle = "w-32 h-32 mx-auto mb-4 rounded-full flex items-center justify-center text-6xl";
    
    if (tracky.stage === 'EGG') {
      const crackLevel = Math.min(tracky.tasksCompletedForHatching / 10, 1);
      return (
        <div className={`${baseStyle} bg-gradient-to-br from-yellow-200 to-yellow-400 border-4 border-yellow-600`}>
          {crackLevel > 0.3 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-8 h-8 bg-gray-800 rounded-full opacity-60"></div>
            </div>
          )}
          🥚
        </div>
      );
    }
    
    if (tracky.stage === 'BABY') {
      const colorClass = emotion === 'happy' ? 'from-green-200 to-green-400' : 
                       emotion === 'sad' ? 'from-red-200 to-red-400' : 
                       'from-blue-200 to-blue-400';
      return (
        <div className={`${baseStyle} bg-gradient-to-br ${colorClass} border-4 border-blue-600 animate-bounce-slow`}>
          👶
        </div>
      );
    }
    
    if (tracky.stage === 'ADULT') {
      let evolutionEmoji = '🧑';
      if (tracky.evolutionPath === 'ATHLETIC') evolutionEmoji = '💪';
      if (tracky.evolutionPath === 'SCHOLAR') evolutionEmoji = '🎓';
      if (tracky.evolutionPath === 'SOCIAL_BUTTERFLY') evolutionEmoji = '🦋';
      
      const colorClass = emotion === 'happy' ? 'from-purple-200 to-purple-400' : 
                       emotion === 'sad' ? 'from-red-200 to-red-400' : 
                       'from-indigo-200 to-indigo-400';
      
      return (
        <div className={`${baseStyle} bg-gradient-to-br ${colorClass} border-4 border-indigo-600`}>
          {evolutionEmoji}
        </div>
      );
    }
    
    return <div className={`${baseStyle} bg-gray-200`}>❓</div>;
  };

  const getStageInfo = () => {
    if (tracky.stage === 'EGG') {
      const progress = (tracky.tasksCompletedForHatching / 10) * 100;
      return {
        title: 'Egg',
        description: `Hatching progress: ${tracky.tasksCompletedForHatching}/10 tasks completed`,
        progress
      };
    }
    
    if (tracky.stage === 'BABY') {
      return {
        title: 'Baby Tracky',
        description: `Growing up! EXP: ${tracky.exp}/1000`,
        progress: (tracky.exp / 1000) * 100
      };
    }
    
    return {
      title: `Adult Tracky - ${tracky.evolutionPath || 'Balanced'}`,
      description: `Fully grown! Level ${Math.floor(tracky.exp / 100)}`,
      progress: 100
    };
  };

  const stageInfo = getStageInfo();

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-4">{stageInfo.title}</h2>
        
        {getTrackySprite()}
        
        <p className="text-sm text-gray-600 mb-4">{stageInfo.description}</p>
        
        {stageInfo.progress < 100 && (
          <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
            <div 
              className="bg-primary-600 h-2 rounded-full transition-all duration-500"
              style={{ width: `${stageInfo.progress}%` }}
            ></div>
          </div>
        )}
        
        <div className="text-xs text-gray-500">
          Emotion: <span className="capitalize">{emotion}</span>
        </div>
      </div>
    </div>
  );
};

export default TrackyDisplay;

