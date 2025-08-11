// components/ProgressBar.tsx
import React from 'react';
import { Check } from 'lucide-react';

interface ProgressBarProps {
  completedTasks: number;
  totalTasks: number;
}

export default function ProgressBar({ completedTasks, totalTasks }: ProgressBarProps) {
  const progressPercentage = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="bg-white rounded-2xl p-6 mb-6 shadow-lg border border-gray-100">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-gray-700 flex items-center">
          <Check className="w-4 h-4 mr-2 text-green-500" />
          Progression
        </span>
        <span className="text-sm font-bold text-purple-600">
          {completedTasks}/{totalTasks} terminées
        </span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-500 ease-out rounded-full"
          style={{ width: `${progressPercentage}%` }}
        />
      </div>
    </div>
  );
}