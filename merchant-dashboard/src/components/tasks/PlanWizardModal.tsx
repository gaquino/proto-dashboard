import { useState, useMemo, useEffect, useRef } from 'react';
import {
  CreditCard,
  Globe,
  Smartphone,
  FileText,
  Gift,
  Calculator,
  ShieldCheck,
  BarChart3,
  Clock,
  DollarSign,
  Users,
  CalendarDays,
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
  MessageCircle,
  Send,
  Bot,
  X,
  type LucideIcon,
} from 'lucide-react';
import Modal from './Modal';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

type Tier = 'starter' | 'standard' | 'advanced';

interface Option {
  id: string;
  label: string;
  icon: LucideIcon;
  tier: Tier;
}

interface Step {
  id: string;
  title: string;
  description: string;
  options: Option[];
}

const steps: Step[] = [
  {
    id: 'payments',
    title: 'How can we help you with orders and payments?',
    description: 'Select all that apply to your business.',
    options: [
      { id: 'in-person',   label: 'Accept payments in person',  icon: CreditCard, tier: 'starter' },
      { id: 'online',      label: 'Accept payments online',     icon: Globe,      tier: 'standard' },
      { id: 'contactless', label: 'Contactless & NFC payments', icon: Smartphone, tier: 'starter' },
      { id: 'invoices',    label: 'Send invoices to customers', icon: FileText,   tier: 'standard' },
      { id: 'gift-cards',  label: 'Offer & accept gift cards',  icon: Gift,       tier: 'standard' },
    ],
  },
  {
    id: 'taxes',
    title: 'How would you like to manage taxes?',
    description: "We'll configure tax handling based on your needs.",
    options: [
      { id: 'auto-tax',    label: 'Auto-calculate sales tax',      icon: Calculator,  tier: 'starter' },
      { id: 'tax-exempt',  label: 'Track tax-exempt transactions', icon: ShieldCheck, tier: 'standard' },
      { id: 'tax-reports', label: 'Generate detailed tax reports',  icon: BarChart3,   tier: 'advanced' },
    ],
  },
  {
    id: 'employees',
    title: 'How can we help you manage your employees?',
    description: 'Pick the workforce tools you need.',
    options: [
      { id: 'timesheets',  label: 'Track hours with timesheets',   icon: Clock,        tier: 'standard' },
      { id: 'payroll',     label: 'Secure payroll management',     icon: DollarSign,   tier: 'advanced' },
      { id: 'permissions', label: 'Employee permissions & roles',  icon: Users,        tier: 'standard' },
      { id: 'scheduling',  label: 'Staff scheduling & shifts',    icon: CalendarDays, tier: 'advanced' },
    ],
  },
];

interface Plan {
  id: Tier;
  name: string;
  price: string;
  tagline: string;
  highlights: string[];
}

const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: '$14.95',
    tagline: 'Essential tools to start selling',
    highlights: ['In-person payments', 'Basic tax calculation', 'Sales dashboard', 'Email support'],
  },
  {
    id: 'standard',
    name: 'Standard',
    price: '$49.95',
    tagline: 'Everything to run your business',
    highlights: ['Online payments', 'Gift cards', 'Employee management', 'Tax tracking', 'Phone support'],
  },
  {
    id: 'advanced',
    name: 'Advanced',
    price: '$69.95',
    tagline: 'Full power for growing businesses',
    highlights: ['All Standard features', 'Payroll', 'Advanced analytics', 'Scheduling', 'Priority support'],
  },
];

const tierRank: Record<Tier, number> = { starter: 0, standard: 1, advanced: 2 };

function getRecommendedTier(selected: Set<string>): Tier {
  if (selected.size === 0) return 'standard';
  const allOptions = steps.flatMap((s) => s.options);
  let maxRank = 0;
  for (const opt of allOptions) {
    if (selected.has(opt.id)) maxRank = Math.max(maxRank, tierRank[opt.tier]);
  }
  if (maxRank >= 2) return 'advanced';
  if (maxRank >= 1) return 'standard';
  return 'starter';
}

/* ------------------------------------------------------------------ */
/*  Chat AI mock                                                       */
/* ------------------------------------------------------------------ */

interface ChatMsg {
  id: string;
  role: 'ai' | 'user' | 'tip';
  content: string;
}

function getAiResponse(message: string, recommended: Tier): string {
  const lower = message.toLowerCase();
  const plan = plans.find((p) => p.id === recommended)!;

  if (lower.includes('price') || lower.includes('cost') || lower.includes('how much'))
    return 'Our plans start at $14.95/mo for Starter, $49.95/mo for Standard, and $69.95/mo for Advanced. All include core payment processing. The difference is the feature set.';

  if (lower.includes('difference') || lower.includes('compare'))
    return `Starter covers in-person payments and basic tax. Standard adds online payments, gift cards, and employee management. Advanced includes payroll, scheduling, and advanced analytics. Based on your selections, I recommend **${plan.name}**.`;

  if (lower.includes('upgrade') || lower.includes('change') || lower.includes('switch') || lower.includes('later'))
    return 'Absolutely! You can upgrade or downgrade anytime from Settings. Changes take effect on your next billing cycle. No contracts or cancellation fees.';

  if (lower.includes('payroll'))
    return 'Payroll is an Advanced feature. It includes automated payroll runs, direct deposit, tax withholding, and year-end W-2 generation. Great if you have more than a couple employees.';

  if (lower.includes('online') || lower.includes('website') || lower.includes('ecommerce'))
    return 'Online payments are available on Standard and Advanced. You get a customizable ordering page, QR code ordering, and website integration. No coding needed.';

  if (lower.includes('employee') || lower.includes('team') || lower.includes('staff'))
    return 'Employee management starts at Standard: clock-in/out, role-based permissions, and timesheets. Advanced adds payroll, scheduling, and shift management.';

  if (lower.includes('tax'))
    return 'All plans include basic sales tax. Standard adds tax-exempt tracking. Advanced includes detailed multi-jurisdiction reports and filing preparation.';

  if (lower.includes('gift'))
    return 'Gift cards are available on Standard and Advanced plans. You can sell physical and digital gift cards, track balances, and accept them as payment across all your locations.';

  return `Based on your selections, the ${plan.name} plan (${plan.price}/mo) is the best fit. Feel free to ask about any specific feature or plan difference!`;
}

const suggestedQuestions = [
  "What's the difference between plans?",
  'Can I upgrade later?',
  'Do I need online payments?',
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

interface PlanWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

export default function PlanWizardModal({ isOpen, onClose, onComplete }: PlanWizardModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set(['in-person']));
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMsg[]>([
    {
      id: 'welcome',
      role: 'ai',
      content:
        "Hi! I'm here to help you choose the right plan. Ask me anything about features, pricing, or plan differences.",
    },
  ]);
  const [chatInput, setChatInput] = useState('');
  const chatScrollRef = useRef<HTMLDivElement>(null);
  const prevRecommended = useRef<Tier>('standard');

  const recommended = useMemo(() => getRecommendedTier(selected), [selected]);

  // Contextual tip when recommendation changes
  useEffect(() => {
    if (prevRecommended.current !== recommended) {
      const plan = plans.find((p) => p.id === recommended)!;
      setChatMessages((prev) => [
        ...prev,
        {
          id: `tip-${Date.now()}`,
          role: 'tip',
          content: `Your selections now point to the **${plan.name}** plan (${plan.price}/mo) \u2014 ${plan.tagline.toLowerCase()}.`,
        },
      ]);
      prevRecommended.current = recommended;
    }
  }, [recommended]);

  // Auto-scroll chat
  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [chatMessages]);

  const toggle = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const sendMessage = (text?: string) => {
    const content = (text ?? chatInput).trim();
    if (!content) return;
    const userMsg: ChatMsg = { id: `u-${Date.now()}`, role: 'user', content };
    const aiContent = getAiResponse(content, recommended);
    const aiMsg: ChatMsg = { id: `a-${Date.now()}`, role: 'ai', content: aiContent };
    setChatMessages((prev) => [...prev, userMsg, aiMsg]);
    setChatInput('');
  };

  const isLastStep = currentStep === steps.length - 1;
  const step = steps[currentStep];

  const handleComplete = () => {
    onComplete();
    setCurrentStep(0);
    setSelected(new Set(['in-person']));
    setChatMessages([
      { id: 'welcome', role: 'ai', content: "Hi! I'm here to help you choose the right plan. Ask me anything about features, pricing, or plan differences." },
    ]);
    setChatOpen(false);
  };

  const handleClose = () => {
    onClose();
    setCurrentStep(0);
    setSelected(new Set(['in-person']));
    setChatOpen(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Plan Recommendation" extraWide>
      <div className="flex flex-col" style={{ minHeight: '34rem' }}>
        <div className="flex flex-1 min-h-0 overflow-hidden">

          {/* ================================================================ */}
          {/*  LEFT: Wizard                                                     */}
          {/* ================================================================ */}
          <div className="flex-1 flex flex-col p-6 min-w-0 relative">

            {/* Chat toggle pill (when closed) */}
            {!chatOpen && (
              <button
                onClick={() => setChatOpen(true)}
                className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-purple/10 text-purple rounded-full text-xs font-medium hover:bg-purple/20 transition-colors z-10"
              >
                <MessageCircle size={13} />
                Ask about plans
              </button>
            )}

            {/* Progress bar */}
            <div className="flex items-center gap-1 mb-7">
              {steps.map((s, i) => {
                const done = i < currentStep;
                const active = i === currentStep;
                return (
                  <div key={s.id} className="flex-1 flex flex-col items-center gap-1.5">
                    <div className="w-full flex items-center">
                      {i > 0 && (
                        <div className={`flex-1 h-0.5 transition-colors duration-300 ${done ? 'bg-emerald-500' : 'bg-gray-200'}`} />
                      )}
                      <div
                        className={[
                          'w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold transition-all duration-300',
                          done
                            ? 'bg-emerald-500 text-white'
                            : active
                              ? 'bg-amber-500 text-white ring-4 ring-amber-100'
                              : 'bg-gray-100 text-gray-400',
                        ].join(' ')}
                      >
                        {done ? <Check size={12} /> : i + 1}
                      </div>
                      {i < steps.length - 1 && (
                        <div className={`flex-1 h-0.5 transition-colors duration-300 ${done ? 'bg-emerald-500' : 'bg-gray-200'}`} />
                      )}
                    </div>
                    <span className={`text-[10px] font-medium capitalize ${active ? 'text-amber-600' : done ? 'text-emerald-600' : 'text-gray-400'}`}>
                      {s.id}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Question */}
            <h3 className="text-lg font-display font-semibold text-gray-900 mb-1">
              {step.title}
            </h3>
            <p className="text-sm text-gray-500 mb-5">{step.description}</p>

            {/* Option cards */}
            <div className="grid grid-cols-2 gap-2.5 flex-1">
              {step.options.map((opt) => {
                const active = selected.has(opt.id);
                return (
                  <button
                    key={opt.id}
                    onClick={() => toggle(opt.id)}
                    className={[
                      'flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 text-left transition-all duration-200 self-start',
                      active
                        ? 'border-amber-400 bg-amber-50/80 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50',
                    ].join(' ')}
                  >
                    <div className={['w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors', active ? 'bg-amber-200/60' : 'bg-gray-100'].join(' ')}>
                      <opt.icon size={17} className={active ? 'text-amber-700' : 'text-gray-400'} />
                    </div>
                    <span className={`text-sm font-medium ${active ? 'text-amber-800' : 'text-gray-600'}`}>
                      {opt.label}
                    </span>
                    {active && (
                      <div className="ml-auto w-5 h-5 rounded-full bg-amber-500 flex items-center justify-center flex-shrink-0">
                        <Check size={11} className="text-white" />
                      </div>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Navigation */}
            <div className="flex justify-between mt-6">
              <button
                onClick={() => setCurrentStep((s) => s - 1)}
                disabled={currentStep === 0}
                className="flex items-center gap-1 px-4 py-2 text-sm text-gray-500 hover:text-gray-700 disabled:opacity-0 transition-all"
              >
                <ArrowLeft size={14} /> Back
              </button>
              {isLastStep ? (
                <button
                  onClick={handleComplete}
                  className="flex items-center gap-1 px-6 py-2.5 bg-amber-500 text-white rounded-xl text-sm font-semibold hover:bg-amber-600 transition-all"
                >
                  Confirm Plan <Check size={14} />
                </button>
              ) : (
                <button
                  onClick={() => setCurrentStep((s) => s + 1)}
                  className="flex items-center gap-1 px-6 py-2.5 bg-amber-500 text-white rounded-xl text-sm font-semibold hover:bg-amber-600 transition-all"
                >
                  Next <ArrowRight size={14} />
                </button>
              )}
            </div>
          </div>

          {/* ================================================================ */}
          {/*  RIGHT: Collapsible AI Chat Panel                                */}
          {/* ================================================================ */}
          <div
            className={[
              'flex flex-col bg-gray-50 transition-all duration-300 ease-in-out overflow-hidden',
              chatOpen ? 'w-80 border-l border-gray-200' : 'w-0',
            ].join(' ')}
          >
            {chatOpen && (
              <div className="flex flex-col h-full w-80">
                {/* Chat header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-purple/10 rounded-lg">
                      <Bot size={14} className="text-purple" />
                    </div>
                    <span className="text-xs font-semibold text-gray-700">Plan Assistant</span>
                  </div>
                  <button
                    onClick={() => setChatOpen(false)}
                    className="p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-200 rounded transition-colors"
                  >
                    <X size={14} />
                  </button>
                </div>

                {/* Chat messages */}
                <div ref={chatScrollRef} className="flex-1 overflow-y-auto p-3 space-y-3">
                  {chatMessages.map((msg) => {
                    if (msg.role === 'tip') {
                      return (
                        <div
                          key={msg.id}
                          className="flex items-start gap-2 px-3 py-2.5 bg-amber-50 border border-amber-200/60 rounded-lg"
                        >
                          <Sparkles size={12} className="text-amber-500 mt-0.5 flex-shrink-0" />
                          <p className="text-[11px] text-amber-800 leading-relaxed">
                            {msg.content.replace(/\*\*(.*?)\*\*/g, '$1')}
                          </p>
                        </div>
                      );
                    }
                    if (msg.role === 'user') {
                      return (
                        <div key={msg.id} className="flex justify-end">
                          <div className="bg-amber-500 text-white px-3 py-2 rounded-xl rounded-br-sm text-xs max-w-[85%] leading-relaxed">
                            {msg.content}
                          </div>
                        </div>
                      );
                    }
                    return (
                      <div key={msg.id} className="flex items-start gap-2">
                        <div className="p-1 bg-purple/10 rounded flex-shrink-0 mt-0.5">
                          <Bot size={10} className="text-purple" />
                        </div>
                        <div className="bg-white border border-gray-200 px-3 py-2 rounded-xl rounded-bl-sm text-xs text-gray-700 max-w-[85%] leading-relaxed">
                          {msg.content.replace(/\*\*(.*?)\*\*/g, '$1')}
                        </div>
                      </div>
                    );
                  })}

                  {/* Suggested questions (show when few messages) */}
                  {chatMessages.length <= 2 && (
                    <div className="space-y-1.5 pt-1">
                      <p className="text-[10px] text-gray-400 font-medium">Quick questions</p>
                      {suggestedQuestions.map((q) => (
                        <button
                          key={q}
                          onClick={() => sendMessage(q)}
                          className="block w-full text-left text-[11px] px-3 py-2 bg-white border border-gray-200 rounded-lg text-gray-600 hover:border-purple/40 hover:text-purple transition-colors"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Chat input */}
                <div className="border-t border-gray-200 p-3">
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                      placeholder="Ask anything..."
                      className="flex-1 px-3 py-2 text-xs border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-purple focus:ring-1 focus:ring-purple/30"
                    />
                    <button
                      onClick={() => sendMessage()}
                      disabled={!chatInput.trim()}
                      className="p-2 bg-purple text-white rounded-lg hover:bg-purple-light disabled:opacity-40 transition-colors"
                    >
                      <Send size={12} />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ================================================================ */}
        {/*  BOTTOM: Plan comparison strip                                    */}
        {/* ================================================================ */}
        <div className="border-t border-gray-200 bg-gray-50/80 px-6 py-4">
          <div className="flex items-center gap-1.5 mb-3">
            <Sparkles size={12} className="text-amber-500" />
            <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
              Your plan updates as you select
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {plans.map((plan) => {
              const isRec = plan.id === recommended;
              return (
                <div
                  key={plan.id}
                  className={[
                    'rounded-xl border-2 p-3.5 transition-all duration-300',
                    isRec
                      ? 'border-amber-400 bg-white shadow-md scale-[1.02] relative'
                      : 'border-gray-200 bg-white',
                  ].join(' ')}
                >
                  {isRec && (
                    <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 bg-amber-500 text-white text-[9px] font-bold uppercase tracking-wider rounded-full whitespace-nowrap">
                      Recommended
                    </span>
                  )}
                  <p className={`text-xs font-bold uppercase tracking-wide ${isRec ? 'text-amber-700' : 'text-gray-400'}`}>
                    {plan.name}
                  </p>
                  <div className="flex items-baseline gap-0.5 mt-1">
                    <span className={`text-xl font-display font-bold ${isRec ? 'text-gray-900' : 'text-gray-700'}`}>
                      {plan.price}
                    </span>
                    <span className="text-[10px] text-gray-400">/mo</span>
                  </div>
                  <p className="text-[11px] text-gray-500 mt-1 leading-snug">
                    {plan.tagline}
                  </p>
                  <ul className="mt-2.5 space-y-1">
                    {plan.highlights.slice(0, 3).map((h) => (
                      <li key={h} className="flex items-center gap-1.5 text-[11px] text-gray-600">
                        <Check size={10} className={isRec ? 'text-amber-500' : 'text-gray-300'} />
                        {h}
                      </li>
                    ))}
                    {plan.highlights.length > 3 && (
                      <li className="text-[10px] text-gray-400 pl-4">
                        +{plan.highlights.length - 3} more
                      </li>
                    )}
                  </ul>
                  <button
                    onClick={handleComplete}
                    className={[
                      'w-full mt-3 py-2 text-[11px] font-semibold rounded-lg transition-colors',
                      isRec
                        ? 'bg-amber-500 text-white hover:bg-amber-600'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
                    ].join(' ')}
                  >
                    Select {plan.name}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Modal>
  );
}
