// components/TodoItem.tsx
import React, { useState } from 'react';
import { Check, Trash2, Edit2 } from 'lucide-react';

interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

interface TodoItemProps {
  task: Task;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onUpdateTask: (id: string, newTitle: string) => void;
}

export default function TodoItem({ task, onToggleTask, onDeleteTask, onUpdateTask }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(task.title);

  const handleSaveEdit = () => {
    if (editText.trim()) {
      onUpdateTask(task.id, editText.trim());
      setIsEditing(false);
    }
  };


  return (
    <div className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-200">
      <div className="flex items-center gap-4">
        {/* Checkbox */}
        <button
          onClick={() => onToggleTask(task.id)}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
            task.completed
              ? 'bg-gradient-to-r from-green-400 to-green-500 border-green-500'
              : 'border-gray-300 hover:border-purple-400'
          }`}
        >
          {task.completed && <Check className="w-4 h-4 text-white" />}
        </button>

        {/* Contenu de la tâche */}
        <div className="flex-1">
          {isEditing ? (
            <div className="flex gap-2">
              <input
                type="text"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSaveEdit()}
                className="flex-1 px-3 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                autoFocus
              />
              <button onClick={handleSaveEdit} className="text-green-600 hover:text-green-700">
                <Check className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div>
              <p className={`font-medium transition-all duration-200 ${
                task.completed 
                  ? 'text-gray-500 line-through' 
                  : 'text-gray-800'
              }`}>
                {task.title}
              </p>
              <p className="text-xs text-gray-400 mt-1">
                {new Date(task.createdAt).toLocaleDateString('fr-FR')}
              </p>
            </div>
          )}
        </div>

        {/* Actions */}
        {!isEditing && (
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="text-gray-400 hover:text-purple-500 transition-colors duration-200"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDeleteTask(task.id)}
              className="text-gray-400 hover:text-red-500 transition-colors duration-200"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}