import { useState } from 'react';
import {
  User,
  Landmark,
  Sparkles,
  FileCheck,
  Users,
  Globe,
  Package,
  Calculator,
  Heart,
  ChevronRight,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react';
import PlanWizardModal from '../tasks/PlanWizardModal';
import InventoryModal from '../tasks/InventoryModal';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type TaskStatus = 'pending' | 'completed' | 'skipped';
type TaskType = 'acknowledge' | 'multi-step' | 'form';

interface Task {
  id: string;
  title: string;
  description: string;
  category: 'setup' | 'growth';
  type: TaskType;
  status: TaskStatus;
  icon: LucideIcon;
}

/* ------------------------------------------------------------------ */
/*  Seed data                                                          */
/* ------------------------------------------------------------------ */

const initialTasks: Task[] = [
  // Mandatory setup
  { id: 'profile',  title: 'Complete Your Profile',      description: 'Add your business name, address, and contact details',     category: 'setup',  type: 'acknowledge', status: 'pending', icon: User },
  { id: 'bank',     title: 'Verify Bank Account',        description: 'Confirm your bank account for deposit payouts',            category: 'setup',  type: 'acknowledge', status: 'pending', icon: Landmark },
  { id: 'plan',     title: 'Plan Recommendation',        description: 'Answer a few questions to find your ideal plan',           category: 'setup',  type: 'multi-step',  status: 'pending', icon: Sparkles },
  { id: 'terms',    title: 'Accept Terms of Service',    description: 'Review and accept the payment processing agreement',       category: 'setup',  type: 'acknowledge', status: 'pending', icon: FileCheck },
  // Optional growth
  { id: 'employees', title: 'Add Your Team',             description: 'Set up employee accounts and permissions',                 category: 'growth', type: 'acknowledge', status: 'pending', icon: Users },
  { id: 'online',    title: 'Setup Online Ordering',     description: 'Enable customers to order from your website',              category: 'growth', type: 'acknowledge', status: 'pending', icon: Globe },
  { id: 'inventory', title: 'Build Your Inventory',      description: 'Add products and manage stock levels',                     category: 'growth', type: 'form',        status: 'pending', icon: Package },
  { id: 'tax',       title: 'Configure Tax Rates',       description: 'Set up tax collection for your region',                    category: 'growth', type: 'acknowledge', status: 'pending', icon: Calculator },
  { id: 'loyalty',   title: 'Create Loyalty Program',    description: 'Reward returning customers with points and discounts',     category: 'growth', type: 'acknowledge', status: 'pending', icon: Heart },
];

/* ------------------------------------------------------------------ */
/*  TasksTab                                                           */
/* ------------------------------------------------------------------ */

export default function TasksTab() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [planOpen, setPlanOpen] = useState(false);
  const [inventoryOpen, setInventoryOpen] = useState(false);

  const setupTasks  = tasks.filter((t) => t.category === 'setup');
  const growthTasks = tasks.filter((t) => t.category === 'growth');

  const setupDone  = setupTasks.filter((t) => t.status === 'completed').length;
  const setupTotal = setupTasks.length;
  const allSetupDone = setupDone === setupTotal;

  const totalDone  = tasks.filter((t) => t.status === 'completed').length;
  const totalCount = tasks.length;

  const progress      = setupTotal > 0 ? (setupDone / setupTotal) * 100 : 0;
  const circumference = 2 * Math.PI * 34; // r = 34

  /* Handlers */
  const update = (id: string, status: TaskStatus) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));

  const handleClick = (task: Task) => {
    if (task.status === 'completed') return;
    if (task.id === 'plan')      return setPlanOpen(true);
    if (task.id === 'inventory') return setInventoryOpen(true);
    update(task.id, 'completed');
  };

  const handleSkip = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    update(id, 'skipped');
  };

  return (
    <div className="space-y-8 max-w-3xl mx-auto">

      {/* ---- Progress header ---- */}
      <div className="flex items-center gap-6 bg-white rounded-2xl border border-gray-200 p-6">
        <div className="relative flex-shrink-0">
          <svg width="80" height="80" viewBox="0 0 80 80">
            <circle cx="40" cy="40" r="34" fill="none" stroke="#F3F4F6" strokeWidth="6" />
            <circle
              cx="40" cy="40" r="34" fill="none"
              stroke={allSetupDone ? '#059669' : '#D97706'}
              strokeWidth="6"
              strokeDasharray={circumference}
              strokeDashoffset={circumference - (progress / 100) * circumference}
              strokeLinecap="round"
              transform="rotate(-90 40 40)"
              className="transition-all duration-700 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            {allSetupDone ? (
              <CheckCircle2 size={24} className="text-emerald-600 animate-check-pop" />
            ) : (
              <span className="text-lg font-bold text-gray-900">{setupDone}/{setupTotal}</span>
            )}
          </div>
        </div>

        <div>
          <h2 className="text-xl font-display font-bold text-gray-900">
            {allSetupDone ? 'Ready to accept payments!' : 'Get started with payments'}
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {allSetupDone
              ? 'All setup tasks are complete. You can now process transactions.'
              : `Complete ${setupTotal - setupDone} more setup task${setupTotal - setupDone !== 1 ? 's' : ''} to start accepting payments.`}
          </p>
          <p className="text-xs text-gray-400 mt-2">
            {totalDone} of {totalCount} total tasks completed
          </p>
        </div>
      </div>

      {/* ---- Mandatory section ---- */}
      <section>
        <div
          className={`rounded-2xl p-5 transition-colors duration-500 ${
            allSetupDone
              ? 'bg-emerald-50/60 border border-emerald-200/60'
              : 'bg-amber-50/60 border border-amber-200/60'
          }`}
        >
          <h3
            className={`text-xs font-bold uppercase tracking-wider mb-4 ${
              allSetupDone ? 'text-emerald-700' : 'text-amber-700'
            }`}
          >
            {allSetupDone ? '\u2713 Setup Complete' : 'Required Setup'}
          </h3>
          <div className="space-y-3">
            {setupTasks.map((task, i) => (
              <TaskCard
                key={task.id}
                task={task}
                index={i}
                mandatory
                onClick={() => handleClick(task)}
                onSkip={(e) => handleSkip(e, task.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ---- Growth section ---- */}
      <section>
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4 px-1">
          Grow Your Business
        </h3>
        <div className="space-y-3">
          {growthTasks.map((task, i) => (
            <TaskCard
              key={task.id}
              task={task}
              index={setupTasks.length + i}
              onClick={() => handleClick(task)}
              onSkip={(e) => handleSkip(e, task.id)}
            />
          ))}
        </div>
      </section>

      {/* ---- Modals ---- */}
      <PlanWizardModal
        isOpen={planOpen}
        onClose={() => setPlanOpen(false)}
        onComplete={() => { update('plan', 'completed'); setPlanOpen(false); }}
      />
      <InventoryModal
        isOpen={inventoryOpen}
        onClose={() => setInventoryOpen(false)}
        onComplete={() => { update('inventory', 'completed'); setInventoryOpen(false); }}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  TaskCard                                                           */
/* ------------------------------------------------------------------ */

interface TaskCardProps {
  task: Task;
  index: number;
  mandatory?: boolean;
  onClick: () => void;
  onSkip: (e: React.MouseEvent) => void;
}

function TaskCard({ task, index, mandatory, onClick, onSkip }: TaskCardProps) {
  const done    = task.status === 'completed';
  const skipped = task.status === 'skipped';
  const Icon    = done ? CheckCircle2 : task.icon;

  return (
    <div
      onClick={done ? undefined : onClick}
      style={{ animation: `task-slide-up 0.4s ease-out ${index * 0.07}s both` }}
      className={[
        'group flex items-center gap-4 p-4 rounded-xl border transition-all',
        done
          ? 'bg-gray-50 border-gray-200 opacity-60 cursor-default'
          : skipped
            ? 'bg-white border-dashed border-gray-300 cursor-pointer hover:border-amber-300'
            : mandatory
              ? 'bg-white border-amber-200/80 cursor-pointer hover:shadow-md hover:border-amber-300'
              : 'bg-white border-gray-200 cursor-pointer hover:shadow-md hover:border-emerald-300',
      ].join(' ')}
    >
      {/* Icon */}
      <div
        className={[
          'flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center transition-colors',
          done
            ? 'bg-gray-100'
            : mandatory
              ? 'bg-amber-100'
              : 'bg-emerald-100',
        ].join(' ')}
      >
        <Icon
          size={18}
          className={[
            done ? 'text-gray-400' : mandatory ? 'text-amber-600' : 'text-emerald-600',
            done ? 'animate-check-pop' : '',
          ].join(' ')}
        />
      </div>

      {/* Text */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <p className={`text-sm font-semibold ${done ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
            {task.title}
          </p>
          {skipped && (
            <span className="px-2 py-0.5 bg-amber-100 text-amber-600 text-[10px] font-bold rounded-full uppercase">
              Skipped
            </span>
          )}
          {done && (
            <span className="px-2 py-0.5 bg-emerald-100 text-emerald-600 text-[10px] font-bold rounded-full uppercase">
              Done
            </span>
          )}
        </div>
        <p className={`text-xs mt-0.5 ${done ? 'text-gray-300' : 'text-gray-500'}`}>
          {task.description}
        </p>
      </div>

      {/* Actions */}
      {!done && (
        <div className="flex items-center gap-2 flex-shrink-0">
          {!skipped && task.type === 'acknowledge' && (
            <button
              onClick={onSkip}
              className="px-3 py-1.5 text-xs text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
            >
              Skip
            </button>
          )}
          <ChevronRight
            size={16}
            className="text-gray-400 group-hover:text-gray-600 transition-colors"
          />
        </div>
      )}
    </div>
  );
}
