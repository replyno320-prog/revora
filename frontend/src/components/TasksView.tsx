import React, { useState } from 'react';
import { 
  CheckSquare, 
  Square, 
  Plus, 
  AlertCircle, 
  Sparkles, 
  Clock, 
  CheckCircle2,
  Trash2,
  TrendingUp,
  ArrowLeft
} from 'lucide-react';
import { RevenueTask } from '../types';

interface TasksViewProps {
  tasks: RevenueTask[];
  onToggleTask: (taskId: string) => void;
  onAddTask: (newTask: Omit<RevenueTask, 'id' | 'createdAt'>) => void;
  onBack?: () => void;
  onNavigate?: (tab: string) => void;
}

export const TasksView: React.FC<TasksViewProps> = ({
  tasks,
  onToggleTask,
  onAddTask,
  onBack,
  onNavigate,
}) => {
  const [filterCategory, setFilterCategory] = useState<string>('ALL');

  const handleBack = () => {
    if (onBack) onBack();
    else if (onNavigate) onNavigate('dashboard');
  };
  const [isAddingTask, setIsAddingTask] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPriority, setNewPriority] = useState<'P0' | 'P1' | 'P2'>('P1');
  const [newImpact, setNewImpact] = useState('+₹15,000');
  const [newCategory, setNewCategory] = useState<'PRICING' | 'COMPETITOR' | 'INVENTORY' | 'PARITY' | 'STRATEGY'>('PRICING');

  const filteredTasks = tasks.filter((t) => {
    if (filterCategory === 'ALL') return true;
    return t.category === filterCategory;
  });

  const pendingCount = tasks.filter((t) => !t.completed).length;

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    onAddTask({
      title: newTitle,
      description: newDesc,
      priority: newPriority,
      category: newCategory,
      completed: false,
      estimatedRevenueImpact: newImpact,
    });

    setNewTitle('');
    setNewDesc('');
    setIsAddingTask(false);
  };

  return (
    <div className="space-y-8 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={handleBack}
            className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#111827] border border-[#3c494d]/40 text-xs font-semibold text-[#32D7FF] hover:bg-[#32D7FF]/10 transition-all cursor-pointer shadow-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Dashboard</span>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-white">
                Revenue Action Queue
              </h1>
              <span className="px-2.5 py-0.5 rounded-full bg-[#8B7CFF]/15 text-[#8B7CFF] text-xs font-semibold border border-[#8B7CFF]/30">
                {pendingCount} Pending Yield Actions
              </span>
            </div>
            <p className="text-sm text-[#bbc9ce] mt-0.5">
              Prioritized revenue-generating tasks with calculated upside impact
            </p>
          </div>
        </div>

        <button
          onClick={() => setIsAddingTask(!isAddingTask)}
          className="btn-primary px-4 py-2 rounded-lg text-xs font-bold flex items-center gap-2 shadow-[0_0_15px_rgba(50,215,255,0.4)] cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Revenue Task</span>
        </button>
      </div>

      {/* New Task Form */}
      {isAddingTask && (
        <form onSubmit={handleCreateTask} className="glass-panel rounded-2xl p-6 space-y-4 border border-[#32D7FF]/40 animate-fade-in">
          <h3 className="text-sm font-bold text-white uppercase tracking-wider">Create Yield Task</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Task Title (e.g. Apply 2-night MLOS on Sula Fest weekend)"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="px-3.5 py-2 bg-[#181b24] border border-[#3c494d]/40 rounded-xl text-xs text-white focus:outline-none focus:border-[#32D7FF]"
              required
            />
            <input
              type="text"
              placeholder="Estimated Revenue Impact (e.g. +₹25,000)"
              value={newImpact}
              onChange={(e) => setNewImpact(e.target.value)}
              className="px-3.5 py-2 bg-[#181b24] border border-[#3c494d]/40 rounded-xl text-xs text-white focus:outline-none focus:border-[#32D7FF]"
            />
          </div>
          <textarea
            placeholder="Detailed description or rationale..."
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            rows={2}
            className="w-full px-3.5 py-2 bg-[#181b24] border border-[#3c494d]/40 rounded-xl text-xs text-white focus:outline-none focus:border-[#32D7FF]"
          />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4 text-xs">
              <div>
                <span className="text-[#869398] mr-2">Priority:</span>
                <select
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value as any)}
                  className="bg-[#181b24] border border-[#3c494d]/40 text-white rounded-lg px-2 py-1"
                >
                  <option value="P0">P0 (Urgent)</option>
                  <option value="P1">P1 (High)</option>
                  <option value="P2">P2 (Medium)</option>
                </select>
              </div>
              <div>
                <span className="text-[#869398] mr-2">Category:</span>
                <select
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value as any)}
                  className="bg-[#181b24] border border-[#3c494d]/40 text-white rounded-lg px-2 py-1"
                >
                  <option value="PRICING">PRICING</option>
                  <option value="COMPETITOR">COMPETITOR</option>
                  <option value="INVENTORY">INVENTORY</option>
                  <option value="PARITY">PARITY</option>
                  <option value="STRATEGY">STRATEGY</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setIsAddingTask(false)}
                className="btn-ghost px-3 py-1.5 rounded-lg text-xs"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="btn-primary px-4 py-1.5 rounded-lg text-xs font-bold"
              >
                Save Action
              </button>
            </div>
          </div>
        </form>
      )}

      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.map((task) => {
          const isP0 = task.priority === 'P0';
          const isP1 = task.priority === 'P1';

          return (
            <div
              key={task.id}
              onClick={() => onToggleTask(task.id)}
              className={`glass-panel rounded-2xl p-5 flex items-start justify-between gap-4 cursor-pointer transition-all duration-200 ${
                task.completed
                  ? 'opacity-50 line-through bg-[#10131c]/40'
                  : 'hover:border-[#32D7FF]/40'
              }`}
            >
              <div className="flex items-start gap-3">
                <button
                  type="button"
                  className="mt-0.5 text-[#32D7FF] hover:scale-110 transition-transform"
                >
                  {task.completed ? (
                    <CheckSquare className="w-5 h-5 text-[#61fbd8]" />
                  ) : (
                    <Square className="w-5 h-5 text-[#869398]" />
                  )}
                </button>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-white">{task.title}</h3>
                    <span
                      className={`text-[9px] font-bold px-2 py-0.2 rounded-full font-mono uppercase ${
                        isP0
                          ? 'bg-[#ffb4ab]/15 text-[#ffb4ab] border border-[#ffb4ab]/30'
                          : isP1
                          ? 'bg-[#32D7FF]/15 text-[#32D7FF] border border-[#32D7FF]/30'
                          : 'bg-[#8B7CFF]/15 text-[#c7bfff]'
                      }`}
                    >
                      {task.priority}
                    </span>
                    <span className="text-[10px] text-[#869398] uppercase font-mono">
                      {task.category}
                    </span>
                  </div>
                  <p className="text-xs text-[#bbc9ce] mt-1">{task.description}</p>
                </div>
              </div>

              <div className="text-right shrink-0">
                {task.estimatedRevenueImpact && (
                  <div className="text-xs font-bold text-[#61fbd8] font-mono">
                    {task.estimatedRevenueImpact}
                  </div>
                )}
                <span className="text-[10px] text-[#869398]">
                  {task.completed ? 'Completed' : 'Actionable'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
