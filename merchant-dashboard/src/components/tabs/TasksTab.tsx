import { useState, useEffect } from 'react';
import { useDashboardStore } from '../../store/dashboardStore';
import {
  User,
  Landmark,
  Sparkles,
  FileCheck,
  CreditCard,
  Users,
  Globe,
  Package,
  Calculator,
  Heart,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react';
import ProfileModal from '../tasks/ProfileModal';
import PlanWizardModal from '../tasks/PlanWizardModal';
import BankModal from '../tasks/BankModal';
import BillingModal from '../tasks/BillingModal';
import TermsModal from '../tasks/TermsModal';
import InventoryModal from '../tasks/InventoryModal';

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type TaskStatus = 'pending' | 'completed' | 'skipped';

interface Task {
  id: string;
  title: string;
  description: string;
  category: 'setup' | 'growth';
  status: TaskStatus;
  icon: LucideIcon;
  effort: string;
  actionLabel: string;
  hasModal: boolean;
}

/* ------------------------------------------------------------------ */
/*  Seed data                                                          */
/* ------------------------------------------------------------------ */

const initialTasks: Task[] = [
  // Mandatory setup — all open modals
  { id: 'profile', title: 'Complete Your Profile',   description: 'Business name, email, phone, and address',            category: 'setup',  status: 'pending', icon: User,      effort: '3 sections',      actionLabel: 'Set up',    hasModal: true },
  { id: 'bank',    title: 'Verify Bank Account',     description: 'Confirm your account for deposit payouts',            category: 'setup',  status: 'pending', icon: Landmark,  effort: 'Quick verify',    actionLabel: 'Verify',    hasModal: true },
  { id: 'plan',    title: 'Plan Recommendation',     description: 'Pick features, get the right plan instantly',         category: 'setup',  status: 'pending', icon: Sparkles,  effort: 'Select features', actionLabel: 'Choose',    hasModal: true },
  { id: 'billing', title: 'Authorize Billing',        description: 'Select apps and authorize monthly subscription',    category: 'setup',  status: 'pending', icon: CreditCard, effort: '3 steps',        actionLabel: 'Authorize', hasModal: true },
  { id: 'terms',   title: 'Accept Terms of Service', description: 'Review and accept the processing agreement',         category: 'setup',  status: 'pending', icon: FileCheck, effort: 'Review & accept', actionLabel: 'Review',    hasModal: true },
  // Optional growth
  { id: 'employees', title: 'Add Your Team',           description: 'Set up employee accounts and permissions',          category: 'growth', status: 'pending', icon: Users,      effort: 'Quick action', actionLabel: 'Set up',    hasModal: false },
  { id: 'online',    title: 'Setup Online Ordering',   description: 'Enable customers to order from your website',       category: 'growth', status: 'pending', icon: Globe,      effort: 'Quick action', actionLabel: 'Enable',    hasModal: false },
  { id: 'inventory', title: 'Build Your Inventory',    description: 'Add products and manage stock levels',              category: 'growth', status: 'pending', icon: Package,    effort: 'Add items',    actionLabel: 'Add',       hasModal: true },
  { id: 'tax',       title: 'Configure Tax Rates',     description: 'Set up tax collection for your region',             category: 'growth', status: 'pending', icon: Calculator,  effort: 'Quick action', actionLabel: 'Configure', hasModal: false },
  { id: 'loyalty',   title: 'Create Loyalty Program',  description: 'Reward returning customers with points',            category: 'growth', status: 'pending', icon: Heart,      effort: 'Quick action', actionLabel: 'Create',    hasModal: false },
];

/* ------------------------------------------------------------------ */
/*  TasksTab                                                           */
/* ------------------------------------------------------------------ */

export default function TasksTab() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  // Modal state
  const [profileOpen, setProfileOpen]     = useState(false);
  const [bankOpen, setBankOpen]           = useState(false);
  const [planOpen, setPlanOpen]           = useState(false);
  const [billingOpen, setBillingOpen]     = useState(false);
  const [termsOpen, setTermsOpen]         = useState(false);
  const [inventoryOpen, setInventoryOpen] = useState(false);

  const setupTasks  = tasks.filter((t) => t.category === 'setup');
  const growthTasks = tasks.filter((t) => t.category === 'growth');

  const setupDone    = setupTasks.filter((t) => t.status === 'completed').length;
  const setupTotal   = setupTasks.length;
  const allSetupDone = setupDone === setupTotal;

  const totalDone  = tasks.filter((t) => t.status === 'completed').length;
  const totalCount = tasks.length;

  const setSetupComplete = useDashboardStore((s) => s.setSetupComplete);
  useEffect(() => { setSetupComplete(allSetupDone); }, [allSetupDone, setSetupComplete]);

  const progress      = setupTotal > 0 ? (setupDone / setupTotal) * 100 : 0;
  const circumference = 2 * Math.PI * 30;

  const update = (id: string, status: TaskStatus) =>
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status } : t)));

  const complete = (id: string) => update(id, 'completed');

  const handleClick = (task: Task) => {
    if (task.status === 'completed') return;
    switch (task.id) {
      case 'profile':   return setProfileOpen(true);
      case 'bank':      return setBankOpen(true);
      case 'plan':      return setPlanOpen(true);
      case 'billing':   return setBillingOpen(true);
      case 'terms':     return setTermsOpen(true);
      case 'inventory': return setInventoryOpen(true);
      default:          return complete(task.id);
    }
  };

  const handleSkip = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    update(id, 'skipped');
  };

  return (
    <div className="space-y-8">

      {/* ---- Progress header ---- */}
      <div className="flex items-center gap-5 bg-white rounded-2xl border border-gray-200 shadow-sm p-5">
        <div className="relative flex-shrink-0">
          <svg width="72" height="72" viewBox="0 0 72 72">
            <circle cx="36" cy="36" r="30" fill="none" stroke="#E7E5E4" strokeWidth="5" />
            <circle
              cx="36" cy="36" r="30" fill="none"
              stroke={allSetupDone ? '#059669' : '#D97706'}
              strokeWidth="5"
              strokeDasharray={circumference}
              strokeDashoffset={circumference - (progress / 100) * circumference}
              strokeLinecap="round"
              transform="rotate(-90 36 36)"
              className="transition-all duration-700 ease-out"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            {allSetupDone ? (
              <CheckCircle2 size={22} className="text-emerald-600 animate-check-pop" />
            ) : (
              <span className="text-base font-bold text-gray-900">{setupDone}/{setupTotal}</span>
            )}
          </div>
        </div>
        <div>
          <h2 className="text-lg font-display font-bold text-gray-900">
            {allSetupDone ? 'Ready to accept payments!' : 'Get started with payments'}
          </h2>
          <p className="text-sm text-gray-500 mt-0.5">
            {allSetupDone
              ? 'All setup tasks are complete. You can now process transactions.'
              : `Complete ${setupTotal - setupDone} more setup task${setupTotal - setupDone !== 1 ? 's' : ''} to start accepting payments.`}
          </p>
          <p className="text-xs text-gray-400 mt-1.5">
            {totalDone} of {totalCount} total tasks completed
          </p>
        </div>
      </div>

      {/* ---- Required setup cards ---- */}
      <section>
        <div
          className={`rounded-2xl p-5 transition-colors duration-500 ${
            allSetupDone
              ? 'bg-emerald-50/60 border border-emerald-200/60'
              : 'bg-emerald-50/40 border border-emerald-200/60'
          }`}
        >
          <div className="flex items-center justify-between mb-4">
            <h3
              className={`text-xs font-bold uppercase tracking-wider ${
                allSetupDone ? 'text-emerald-700' : 'text-emerald-700'
              }`}
            >
              {allSetupDone ? '\u2713 Setup Complete' : 'Required Setup'}
            </h3>
            <span className="text-xs text-gray-400">
              {setupDone} of {setupTotal} completed
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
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

      {/* ---- Growth cards ---- */}
      <section>
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-4 px-1">
          Grow Your Business
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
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
      <ProfileModal
        isOpen={profileOpen}
        onClose={() => setProfileOpen(false)}
        onComplete={() => { complete('profile'); setProfileOpen(false); }}
      />
      <BankModal
        isOpen={bankOpen}
        onClose={() => setBankOpen(false)}
        onComplete={() => { complete('bank'); setBankOpen(false); }}
      />
      <PlanWizardModal
        isOpen={planOpen}
        onClose={() => setPlanOpen(false)}
        onComplete={() => { complete('plan'); setPlanOpen(false); }}
      />
      <BillingModal
        isOpen={billingOpen}
        onClose={() => setBillingOpen(false)}
        onComplete={() => { complete('billing'); setBillingOpen(false); }}
      />
      <TermsModal
        isOpen={termsOpen}
        onClose={() => setTermsOpen(false)}
        onComplete={() => { complete('terms'); setTermsOpen(false); }}
      />
      <InventoryModal
        isOpen={inventoryOpen}
        onClose={() => setInventoryOpen(false)}
        onComplete={() => { complete('inventory'); setInventoryOpen(false); }}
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
      style={{ animation: `task-slide-up 0.4s ease-out ${index * 0.06}s both` }}
      className={[
        'group flex flex-col rounded-xl border p-4 transition-all duration-200',
        done
          ? 'bg-gray-50 border-gray-200 cursor-default'
          : skipped
            ? 'bg-white border-dashed border-gray-300 cursor-pointer hover:border-emerald-300 hover:shadow-sm'
            : mandatory
              ? 'bg-white border-emerald-200/80 shadow-sm cursor-pointer hover:shadow-md hover:-translate-y-0.5'
              : 'bg-white border-gray-200 shadow-sm cursor-pointer hover:shadow-md hover:-translate-y-0.5',
      ].join(' ')}
      onClick={done ? undefined : onClick}
    >
      {/* Header: icon + status */}
      <div className="flex items-start justify-between mb-3">
        <div
          className={[
            'w-10 h-10 rounded-xl flex items-center justify-center',
            done ? 'bg-gray-100' : mandatory ? 'bg-emerald-100' : 'bg-emerald-50',
          ].join(' ')}
        >
          <Icon
            size={20}
            className={[
              done ? 'text-gray-400' : mandatory ? 'text-emerald-600' : 'text-emerald-600',
              done ? 'animate-check-pop' : '',
            ].join(' ')}
          />
        </div>
        {done && (
          <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded-full uppercase">
            Done
          </span>
        )}
        {skipped && (
          <span className="px-2 py-0.5 bg-emerald-100 text-emerald-600 text-[10px] font-bold rounded-full uppercase">
            Skipped
          </span>
        )}
      </div>

      {/* Body */}
      <h4 className={`text-sm font-semibold leading-snug ${done ? 'text-gray-400 line-through' : 'text-gray-900'}`}>
        {task.title}
      </h4>
      <p className={`text-xs mt-1 leading-relaxed flex-1 ${done ? 'text-gray-300' : 'text-gray-500'}`}>
        {task.description}
      </p>

      {/* Footer */}
      {done ? (
        <p className="text-[11px] text-gray-400 mt-3">Completed</p>
      ) : (
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
          <span className="text-[11px] text-gray-400">{task.effort}</span>
          <div className="flex items-center gap-1.5">
            {!skipped && !task.hasModal && (
              <button
                onClick={onSkip}
                className="px-2.5 py-1 text-[11px] text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md transition-colors"
              >
                Skip
              </button>
            )}
            <button
              onClick={(e) => { e.stopPropagation(); onClick(); }}
              className={[
                'px-3 py-1 text-[11px] font-semibold rounded-md transition-colors',
                mandatory
                  ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                  : 'bg-gray-900 text-white hover:bg-gray-800',
              ].join(' ')}
            >
              {skipped ? 'Resume' : task.actionLabel}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
