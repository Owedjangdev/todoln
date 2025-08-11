"use client";

import { useState, useEffect } from 'react';
import { Check } from 'lucide-react';
import ProgressBar from '@/components/ProgressBar';
import TodoForm from '@/components/TodoForm';
import TodoItem from '@/components/TodoItem';

// Types
interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

export default function ModernTodoList() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  // 🔥 CHARGEMENT DES VRAIES DONNÉES AU DÉMARRAGE
  useEffect(() => {
    fetchTasks();
  }, []);

  // 📡 FONCTION POUR RÉCUPÉRER TOUTES LES TÂCHES (READ)
  const fetchTasks = async () => {
    try {
      setLoading(true);
      console.log('📖 Chargement des tâches...');
      
      const response = await fetch('/api/task');
      
      if (response.ok) {
        const data = await response.json();
        console.log('✅ Tâches chargées:', data);
        setTasks(data);
      } else {
        console.error('❌ Erreur lors du chargement:', response.status);
      }
    } catch (error) {
      console.error('💥 Erreur réseau:', error);
    } finally {
      setLoading(false);
    }
  };

  // ➕ FONCTION POUR AJOUTER UNE TÂCHE (CREATE)
  const addTask = async (title: string) => {
    try {
      console.log('➕ Ajout de la tâche:', title);
      
      const response = await fetch('/api/task', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ title }),
      });

      if (response.ok) {
        const newTask = await response.json();
        console.log('✅ Tâche ajoutée:', newTask);
        
        // Ajouter la nouvelle tâche au début de la liste
        setTasks([newTask, ...tasks]);
      } else {
        const errorText = await response.text();
        console.error('❌ Erreur lors de l\'ajout:', response.status, errorText);
        alert(`Erreur lors de l'ajout: ${errorText}`);
      }
    } catch (error) {
      console.error('💥 Erreur réseau lors de l\'ajout:', error);
      alert('Erreur de connexion lors de l\'ajout');
    }
  };

  // 🔄 FONCTION POUR TOGGLE UNE TÂCHE (UPDATE)
  const toggleTask = async (id: string) => {
    try {
      const task = tasks.find(t => t.id === id);
      if (!task) return;

      console.log('🔄 Toggle de la tâche:', id);
      
      const response = await fetch(`/api/task/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          completed: !task.completed,
          title: task.title 
        }),
      });

      if (response.ok) {
        const updatedTask = await response.json();
        console.log('✅ Tâche mise à jour:', updatedTask);
        
        // Mettre à jour la tâche dans la liste
        setTasks(tasks.map(t => t.id === id ? updatedTask : t));
      } else {
        console.error('❌ Erreur lors du toggle:', response.status);
      }
    } catch (error) {
      console.error('💥 Erreur réseau lors du toggle:', error);
    }
  };

  // 🗑️ FONCTION POUR SUPPRIMER UNE TÂCHE (DELETE)
  const deleteTask = async (id: string) => {
    try {
      console.log('🗑️ Suppression de la tâche:', id);
      
      const response = await fetch(`/api/task/${id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        console.log('✅ Tâche supprimée');
        
        // Retirer la tâche de la liste
        setTasks(tasks.filter(task => task.id !== id));
      } else {
        console.error('❌ Erreur lors de la suppression:', response.status);
      }
    } catch (error) {
      console.error('💥 Erreur réseau lors de la suppression:', error);
    }
  };

  // ✏️ FONCTION POUR MODIFIER UNE TÂCHE (UPDATE)
  const updateTask = async (id: string, newTitle: string) => {
    try {
      const task = tasks.find(t => t.id === id);
      if (!task) return;

      console.log('✏️ Modification de la tâche:', id, newTitle);
      
      const response = await fetch(`/api/task/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          title: newTitle,
          completed: task.completed 
        }),
      });

      if (response.ok) {
        const updatedTask = await response.json();
        console.log('✅ Tâche modifiée:', updatedTask);
        
        // Mettre à jour la tâche dans la liste
        setTasks(tasks.map(t => t.id === id ? updatedTask : t));
      } else {
        console.error('❌ Erreur lors de la modification:', response.status);
      }
    } catch (error) {
      console.error('💥 Erreur réseau lors de la modification:', error);
    }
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

        {/* État de chargement */}
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-2xl p-4 shadow-lg border border-gray-100 animate-pulse">
                <div className="flex items-center gap-4">
                  <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
                  <div className="flex-1">
                    <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                    <div className="h-3 bg-gray-100 rounded w-1/2"></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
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
          </>
        )}
      </div>
    </div>
  );
}