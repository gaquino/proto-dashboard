import { useState, useEffect, useRef } from 'react';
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
  Send,
  Bot,
  Sparkles,
  MessageCircle,
  Star,
  Percent,
  Wallet,
  ShoppingCart,
  type LucideIcon,
} from 'lucide-react';
import Modal from './Modal';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

type Tier = 'starter' | 'standard' | 'advanced';

interface Option { id: string; label: string; icon: LucideIcon; tier: Tier }
interface Step { id: string; title: string; description: string; options: Option[] }

const steps: Step[] = [
  {
    id: 'your business',
    title: 'How can we help you run your business?',
    description: 'Select all that apply. We\'ll help you get started with features so you can get the most out of your plan.',
    options: [
      { id: 'offer-gift',      label: 'Offer gift cards',                     icon: Gift,         tier: 'standard' },
      { id: 'reward-loyalty',  label: 'Reward loyal customers',               icon: Star,         tier: 'advanced' },
      { id: 'cash-discount',   label: 'Offer discounts for paying with cash', icon: Percent,      tier: 'standard' },
      { id: 'track-hours',     label: 'Track employee hours with timesheets', icon: Clock,        tier: 'standard' },
      { id: 'enable-payroll',  label: 'Enable secure payroll management',     icon: Wallet,       tier: 'advanced' },
      { id: 'collect-tax',     label: 'Collect and file sales tax automatically', icon: Calculator, tier: 'starter' },
      { id: 'setup-online',    label: 'Set up online ordering',               icon: ShoppingCart,  tier: 'standard' },
      { id: 'pay-bills',       label: 'Pay bills from your dashboard',        icon: FileText,     tier: 'advanced' },
    ],
  },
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
  const allOptions = steps.flatMap((s) => s.options);
  let maxRank = 0;
  for (const opt of allOptions) {
    if (selected.has(opt.id)) maxRank = Math.max(maxRank, tierRank[opt.tier]);
  }
  if (maxRank >= 2) return 'advanced';
  if (maxRank >= 1) return 'standard';
  return 'starter';
}

const statusMessages = [
  'Understanding your business...',
  'Analyzing your payment needs...',
  'Evaluating tax requirements...',
  'Matching employee tools...',
];

/* ------------------------------------------------------------------ */
/*  Chat (pure Q&A, no plan cards)                                     */
/* ------------------------------------------------------------------ */

interface ChatMsg { id: string; role: 'ai' | 'user'; content: string }

function getAiResponse(message: string): string {
  const lower = message.toLowerCase();

  if (lower.includes('price') || lower.includes('cost') || lower.includes('how much'))
    return 'Our plans: Starter at $14.95/mo, Standard at $49.95/mo, and Advanced at $69.95/mo. All include core payment processing — the difference is the feature set.';
  if (lower.includes('difference') || lower.includes('compare'))
    return 'Starter covers in-person payments and basic tax. Standard adds online payments, gift cards, and employee management. Advanced includes payroll, scheduling, and advanced analytics.';
  if (lower.includes('upgrade') || lower.includes('change') || lower.includes('switch') || lower.includes('later'))
    return 'You can upgrade or downgrade anytime from Settings. Changes take effect on your next billing cycle. No contracts or cancellation fees.';
  if (lower.includes('payroll'))
    return 'Payroll is an Advanced feature. It includes automated payroll runs, direct deposit, tax withholding, and year-end W-2 generation.';
  if (lower.includes('online') || lower.includes('website'))
    return 'Online payments are available on Standard and Advanced. You get a customizable ordering page, QR code ordering, and website integration.';
  if (lower.includes('employee') || lower.includes('team') || lower.includes('staff'))
    return 'Employee management starts at Standard: clock-in/out, permissions, and timesheets. Advanced adds payroll and scheduling.';
  if (lower.includes('tax'))
    return 'All plans include basic sales tax. Standard adds tax-exempt tracking. Advanced includes detailed reports and filing prep.';
  if (lower.includes('gift'))
    return 'Gift cards are available on Standard and Advanced. Sell physical and digital gift cards, track balances across locations.';
  if (lower.includes('contactless') || lower.includes('nfc') || lower.includes('tap'))
    return 'Contactless/NFC payments are included in all plans. Your terminal accepts Apple Pay, Google Pay, and tap-to-pay out of the box.';
  return 'Great question! Feel free to ask about any specific feature, plan pricing, or what each tier includes. I\'m here to help you make the best choice.';
}

const suggestedQuestions = [
  "What's the difference between plans?",
  'Can I upgrade later?',
  'Tell me about online payments',
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

interface Props { isOpen: boolean; onClose: () => void; onComplete: () => void }

export default function PlanWizardModal({ isOpen, onClose, onComplete }: Props) {
  const [currentStep, setCurrentStep] = useState(0);
  const [selected, setSelected] = useState<Set<string>>(new Set(['in-person']));
  const [mobileChat, setMobileChat] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMsg[]>([
    { id: 'welcome', role: 'ai', content: "Hi! I'm here to help you understand your options. Ask me anything about features, pricing, or plan differences while you go through the questions." },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [revealing, setRevealing] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  const showReveal = currentStep === steps.length; // step 4 = reveal
  const isQuestionStep = currentStep < steps.length;
  const recommended = getRecommendedTier(selected);

  useEffect(() => {
    if (chatScrollRef.current) chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
  }, [chatMessages]);

  // Reveal animation trigger
  useEffect(() => {
    if (showReveal && !revealed) {
      setRevealing(true);
      const timer = setTimeout(() => { setRevealing(false); setRevealed(true); }, 1800);
      return () => clearTimeout(timer);
    }
  }, [showReveal, revealed]);

  const toggle = (id: string) => {
    setSelected((prev) => { const n = new Set(prev); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  };

  const sendMessage = (text?: string) => {
    const content = (text ?? chatInput).trim();
    if (!content) return;
    setChatMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', content },
      { id: `a-${Date.now()}`, role: 'ai', content: getAiResponse(content) },
    ]);
    setChatInput('');
  };

  const reset = () => {
    setCurrentStep(0);
    setSelected(new Set(['in-person']));
    setChatMessages([{ id: 'welcome', role: 'ai', content: "Hi! I'm here to help you understand your options. Ask me anything about features, pricing, or plan differences while you go through the questions." }]);
    setRevealing(false);
    setRevealed(false);
    setMobileChat(false);
  };

  const handleComplete = () => { onComplete(); reset(); };
  const handleClose = () => { onClose(); reset(); };

  const goToReveal = () => { setRevealed(false); setCurrentStep(steps.length); };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Plan Recommendation" extraWide overflowHidden>
      <div className="flex h-[36rem]">

        {/* ============================================================ */}
        {/*  LEFT: Wizard / Reveal                                        */}
        {/* ============================================================ */}
        <div className={`flex-1 flex flex-col min-w-0 overflow-hidden ${mobileChat ? 'hidden lg:flex' : 'flex'}`}>

          {/* --- Question steps --- */}
          {isQuestionStep && (
            <div className="flex-1 flex flex-col p-6 overflow-y-auto relative">

              {/* Mobile chat toggle */}
              <button
                onClick={() => setMobileChat(true)}
                className="lg:hidden absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-purple/10 text-purple rounded-full text-xs font-medium hover:bg-purple/20 transition-colors z-10"
              >
                <MessageCircle size={13} /> Ask AI
              </button>

              {/* Progress bar */}
              <div className="flex items-center gap-1 mb-7">
                {steps.map((s, i) => {
                  const done = i < currentStep;
                  const active = i === currentStep;
                  return (
                    <div key={s.id} className="flex-1 flex flex-col items-center gap-1.5">
                      <div className="w-full flex items-center">
                        {i > 0 && <div className={`flex-1 h-0.5 transition-colors duration-300 ${done ? 'bg-emerald-500' : 'bg-gray-200'}`} />}
                        <div className={[
                          'w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold transition-all duration-300',
                          done ? 'bg-emerald-500 text-white' : active ? 'bg-emerald-600 text-white ring-4 ring-emerald-100' : 'bg-gray-100 text-gray-400',
                        ].join(' ')}>
                          {done ? <Check size={12} /> : i + 1}
                        </div>
                        {i < steps.length - 1 && <div className={`flex-1 h-0.5 transition-colors duration-300 ${done ? 'bg-emerald-500' : 'bg-gray-200'}`} />}
                      </div>
                      <span className={`text-[10px] font-medium capitalize ${active ? 'text-emerald-600' : done ? 'text-emerald-600' : 'text-gray-400'}`}>{s.id}</span>
                    </div>
                  );
                })}
              </div>

              {/* Question */}
              <h3 className="text-lg font-display font-semibold text-gray-900 mb-1">{steps[currentStep].title}</h3>
              <p className="text-sm text-gray-500 mb-5">{steps[currentStep].description}</p>

              {/* Options */}
              <div className="grid grid-cols-2 gap-2.5">
                {steps[currentStep].options.map((opt) => {
                  const active = selected.has(opt.id);
                  return (
                    <button key={opt.id} onClick={() => toggle(opt.id)} className={[
                      'flex items-center gap-3 px-4 py-3.5 rounded-xl border-2 text-left transition-all duration-200',
                      active ? 'border-emerald-400 bg-emerald-50/80 shadow-sm' : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50',
                    ].join(' ')}>
                      <div className={['w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors', active ? 'bg-emerald-200/60' : 'bg-gray-100'].join(' ')}>
                        <opt.icon size={17} className={active ? 'text-emerald-700' : 'text-gray-400'} />
                      </div>
                      <span className={`text-sm font-medium ${active ? 'text-emerald-800' : 'text-gray-600'}`}>{opt.label}</span>
                      {active && <div className="ml-auto w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0"><Check size={11} className="text-white" /></div>}
                    </button>
                  );
                })}
              </div>

              <div className="flex-1" />

              {/* Navigation */}
              <div className="flex justify-between mt-6">
                <button onClick={() => setCurrentStep((s) => s - 1)} disabled={currentStep === 0} className="flex items-center gap-1 px-4 py-2 text-sm text-gray-500 hover:text-gray-700 disabled:opacity-0 transition-all">
                  <ArrowLeft size={14} /> Back
                </button>
                {currentStep === steps.length - 1 ? (
                  <button onClick={goToReveal} className="flex items-center gap-1 px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-all">
                    See my recommendation <Sparkles size={14} />
                  </button>
                ) : (
                  <button onClick={() => setCurrentStep((s) => s + 1)} className="flex items-center gap-1 px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-all">
                    Next <ArrowRight size={14} />
                  </button>
                )}
              </div>
            </div>
          )}

          {/* --- Status bar (bottom of question steps) --- */}
          {isQuestionStep && (
            <div className="border-t border-gray-200 bg-gray-50/80 px-6 py-3 flex items-center gap-3 flex-shrink-0">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" style={{ animation: 'pulse-dot 1.4s ease-in-out infinite' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" style={{ animation: 'pulse-dot 1.4s ease-in-out 0.2s infinite' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" style={{ animation: 'pulse-dot 1.4s ease-in-out 0.4s infinite' }} />
              </div>
              <span className="text-xs text-gray-500">{statusMessages[currentStep]}</span>
              <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${((currentStep + 1) / (steps.length + 1)) * 100}%`,
                    background: 'linear-gradient(90deg, #10B981, #34D399)',
                    backgroundSize: '200% 100%',
                    animation: 'status-shimmer 2s linear infinite',
                  }}
                />
              </div>
            </div>
          )}

          {/* --- Reveal step --- */}
          {showReveal && (
            <div className="flex-1 flex flex-col items-center justify-center p-6">
              {revealing ? (
                /* Calculating animation */
                <div className="flex flex-col items-center gap-4">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-full border-4 border-gray-200" />
                    <div className="absolute inset-0 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles size={20} className="text-emerald-600" />
                    </div>
                  </div>
                  <p className="text-sm font-medium text-gray-600">Finding your perfect plan...</p>
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" style={{ animation: 'pulse-dot 1s ease-in-out infinite' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" style={{ animation: 'pulse-dot 1s ease-in-out 0.2s infinite' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" style={{ animation: 'pulse-dot 1s ease-in-out 0.4s infinite' }} />
                  </div>
                </div>
              ) : (
                /* Plan cards revealed */
                <div className="w-full max-w-2xl">
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-display font-bold text-gray-900">Here's what we recommend</h3>
                    <p className="text-sm text-gray-500 mt-1">Based on your selections, pick the plan that works best for you.</p>
                  </div>

                  <div className="grid grid-cols-3 gap-4 items-end">
                    {plans.map((plan, i) => {
                      const isRec = plan.id === recommended;
                      return (
                        <div
                          key={plan.id}
                          style={{ animation: `plan-reveal 0.5s ease-out ${i * 0.15}s both` }}
                          className={[
                            'rounded-2xl border-2 p-5 transition-all relative',
                            isRec
                              ? 'border-emerald-400 bg-white shadow-lg scale-105 z-10'
                              : 'border-gray-200 bg-white shadow-sm',
                          ].join(' ')}
                        >
                          {isRec && (
                            <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-emerald-600 text-white text-[10px] font-bold uppercase tracking-wider rounded-full whitespace-nowrap">
                              Recommended for you
                            </span>
                          )}
                          <p className={`text-xs font-bold uppercase tracking-wide ${isRec ? 'text-emerald-600' : 'text-gray-400'}`}>
                            {plan.name}
                          </p>
                          <div className="flex items-baseline gap-0.5 mt-1.5">
                            <span className={`text-2xl font-display font-bold ${isRec ? 'text-gray-900' : 'text-gray-700'}`}>{plan.price}</span>
                            <span className="text-xs text-gray-400">/mo</span>
                          </div>
                          <p className="text-xs text-gray-500 mt-1.5">{plan.tagline}</p>
                          <ul className="mt-4 space-y-1.5">
                            {plan.highlights.map((h) => (
                              <li key={h} className="flex items-center gap-2 text-xs text-gray-600">
                                <Check size={12} className={isRec ? 'text-emerald-500' : 'text-gray-300'} />
                                {h}
                              </li>
                            ))}
                          </ul>
                          <button
                            onClick={handleComplete}
                            className={[
                              'w-full mt-5 py-2.5 text-xs font-semibold rounded-xl transition-colors',
                              isRec
                                ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200',
                            ].join(' ')}
                          >
                            {isRec ? 'Get Started' : `Select ${plan.name}`}
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  <button
                    onClick={() => { setCurrentStep(0); setRevealed(false); }}
                    className="mt-4 mx-auto flex items-center gap-1 text-xs text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <ArrowLeft size={12} /> Change my answers
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ============================================================ */}
        {/*  RIGHT: Chat Panel (pure Q&A)                                 */}
        {/* ============================================================ */}
        <div className={`flex flex-col bg-gray-50 border-l border-gray-200 ${mobileChat ? 'flex w-full lg:w-80' : 'hidden lg:flex lg:w-80'}`}>
            <div className="flex flex-col h-full lg:w-80">
              <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setMobileChat(false)}
                    className="lg:hidden flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 mr-2"
                  >
                    <ArrowLeft size={14} />
                  </button>
                  <div className="p-1.5 bg-purple/10 rounded-lg"><Bot size={14} className="text-purple" /></div>
                  <span className="text-xs font-semibold text-gray-700">Plan Assistant</span>
                </div>
                <span className="text-[10px] text-gray-400">Ask anything</span>
              </div>

              <div ref={chatScrollRef} className="flex-1 overflow-y-auto p-3 space-y-3">
                {chatMessages.map((msg) => (
                  msg.role === 'user' ? (
                    <div key={msg.id} className="flex justify-end">
                      <div className="bg-emerald-600 text-white px-3 py-2 rounded-xl rounded-br-sm text-xs max-w-[85%] leading-relaxed">{msg.content}</div>
                    </div>
                  ) : (
                    <div key={msg.id} className="flex items-start gap-2">
                      <div className="p-1 bg-purple/10 rounded flex-shrink-0 mt-0.5"><Bot size={10} className="text-purple" /></div>
                      <div className="bg-white border border-gray-200 px-3 py-2 rounded-xl rounded-bl-sm text-xs text-gray-700 max-w-[85%] leading-relaxed">{msg.content}</div>
                    </div>
                  )
                ))}

                {chatMessages.filter((m) => m.role === 'user').length === 0 && (
                  <div className="space-y-1.5 pt-1">
                    <p className="text-[10px] text-gray-400 font-medium">Quick questions</p>
                    {suggestedQuestions.map((q) => (
                      <button key={q} onClick={() => sendMessage(q)} className="block w-full text-left text-[11px] px-3 py-2 bg-white border border-gray-200 rounded-lg text-gray-600 hover:border-purple/40 hover:text-purple transition-colors">
                        {q}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-gray-200 p-3 flex-shrink-0">
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Ask anything..."
                    className="flex-1 px-3 py-2 text-xs border border-gray-200 rounded-lg bg-white focus:outline-none focus:border-purple focus:ring-1 focus:ring-purple/30"
                  />
                  <button onClick={() => sendMessage()} disabled={!chatInput.trim()} className="p-2 bg-purple text-white rounded-lg hover:bg-purple-light disabled:opacity-40 transition-colors">
                    <Send size={12} />
                  </button>
                </div>
              </div>
            </div>
        </div>
      </div>
    </Modal>
  );
}
