"use client";

import { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import ProgressBar from '@/components/ProgressBar';
import TodoForm from '@/components/TodoForm';
import TodoItem from '@/components/TodoItem';     
// Types (à conserver dans le fichier principal si vous le souhaitez)
interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

export default function ModernTodoList() {
  const [tasks, setTasks] = useState<Task[]>([]);

  // Simulation des données initiales (à remplacer par des appels API plus tard)
  useEffect(() => {
    const mockTasks: Task[] = [
      {
        id: '1',
        title: 'Terminer le projet Next.js',
        completed: false,
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        title: 'Apprendre Prisma',
        completed: true,
        createdAt: new Date().toISOString()
      },
      {
        id: '3',
        title: 'Configurer la base de données',
        completed: false,
        createdAt: new Date().toISOString()
      }
    ];
    setTasks(mockTasks);
  }, []);

  // Fonctions de gestion des tâches (CRUD)
  const addTask = (title: string) => {
    const task: Task = {
      id: Date.now().toString(),
      title: title,
      completed: false,
      createdAt: new Date().toISOString()
    };
    setTasks([task, ...tasks]);
  };

  const toggleTask = (id: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const updateTask = (id: string, newTitle: string) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, title: newTitle } : task
    ));
  };

  // Calcul des statistiques pour la barre de progression
  const completedTasks = tasks.filter(task => task.completed).length;
  const totalTasks = tasks.length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 py-8 px-4">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent mb-2">
            Ma TodoList
          </h1>
          <p className="text-gray-600">Organisez vos tâches quotidiennes avec style</p>
        </div>

        {/* Composant de la barre de progression */}
        <ProgressBar completedTasks={completedTasks} totalTasks={totalTasks} />

        {/* Composant du formulaire d'ajout */}
        <TodoForm onAddTask={addTask} />

        {/* Liste des tâches */}
        <div className="space-y-3">
          {tasks.map((task) => (
            <TodoItem
              key={task.id}
              task={task}
              onToggleTask={toggleTask}
              onDeleteTask={deleteTask}
              onUpdateTask={updateTask}
            />
          ))}
        </div>

        {/* Message si la liste est vide */}
        {tasks.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-gray-500">Aucune tâche pour le moment</p>
            <p className="text-sm text-gray-400">Ajoutez votre première tâche ci-dessus</p>
          </div>
        )}

        {/* Footer info */}
        {tasks.length > 0 && (
          <div className="text-center mt-8 text-sm text-gray-500">
            Il vous reste {tasks.filter(t => !t.completed).length} tâche{tasks.filter(t => !t.completed).length !== 1 ? 's' : ''} à terminer
          </div>
        )}
      </div>
    </div>
  );
}