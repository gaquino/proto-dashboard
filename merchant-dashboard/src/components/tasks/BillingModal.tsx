import { useState, useEffect, useRef } from 'react';
import {
  CreditCard,
  ShoppingBag,
  BarChart3,
  Users,
  Shield,
  Landmark,
  Zap,
  Globe,
  Layout,
  ArrowRight,
  ArrowLeft,
  Check,
  Send,
  Bot,
  Sparkles,
  MessageCircle,
} from 'lucide-react';
import Modal from './Modal';

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

interface AppItem {
  id: string;
  name: string;
  description: string;
  price: string;
  priceValue: number;
  icon: typeof CreditCard;
  required: boolean;
}

const apps: AppItem[] = [
  { id: 'payments',  name: 'Payments',           description: 'Accept credit, debit, and contactless payments',      price: '$9.95',  priceValue: 9.95,  icon: CreditCard,  required: true },
  { id: 'register',  name: 'Register',           description: 'Point-of-sale register with order management',        price: '$14.95', priceValue: 14.95, icon: ShoppingBag, required: true },
  { id: 'analytics', name: 'Analytics',          description: 'Sales reports, trends, and business insights',         price: '$9.95',  priceValue: 9.95,  icon: BarChart3,   required: false },
  { id: 'employees', name: 'Employee Management', description: 'Timesheets, permissions, and shift scheduling',       price: '$4.95',  priceValue: 4.95,  icon: Users,       required: false },
  { id: 'security',  name: 'Security Plus',       description: 'Advanced fraud protection and chargeback defense',    price: '$4.95',  priceValue: 4.95,  icon: Shield,      required: false },
  { id: 'rapid',     name: 'Rapid Deposit',       description: 'Get your funds next day — 3% fee per transaction',     price: '$0.00',  priceValue: 0,     icon: Zap,         required: false },
  { id: 'ordering',  name: 'Online Ordering',     description: 'Let customers order from your website or QR code',     price: '$9.95',  priceValue: 9.95,  icon: Globe,       required: false },
  { id: 'website',   name: 'Website Creation',    description: 'Build a professional business website in minutes',     price: '$14.95', priceValue: 14.95, icon: Layout,      required: false },
];

interface StepMeta {
  id: string;
  label: string;
}

const stepsMeta: StepMeta[] = [
  { id: 'apps', label: 'Apps' },
  { id: 'review', label: 'Review' },
  { id: 'confirm', label: 'Confirm' },
];

const statusMessages = [
  'Preparing your subscription...',
  'Calculating monthly total...',
  'Finalizing authorization...',
];

/* ------------------------------------------------------------------ */
/*  Chat                                                               */
/* ------------------------------------------------------------------ */

interface ChatMsg { id: string; role: 'ai' | 'user'; content: string }

function getAiResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('payment method') || lower.includes('change') && lower.includes('bank') || lower.includes('how do you charge') || lower.includes('debit'))
    return 'We use the same bank account that receives your payment deposits to charge your monthly app subscriptions. There\'s no separate payment method — it\'s all tied to your verified bank account on file. This keeps things simple and secure.';
  if (lower.includes('cancel') || lower.includes('refund'))
    return 'You can cancel any optional app anytime from Settings. Refunds are prorated for the remaining billing period. Required apps (Payments & Register) stay active while your account is open.';
  if (lower.includes('price') || lower.includes('cost') || lower.includes('how much'))
    return 'Payments ($9.95/mo) and Register ($14.95/mo) are required. Optional: Analytics ($9.95/mo), Employee Mgmt ($4.95/mo), Security Plus ($4.95/mo), Online Ordering ($9.95/mo), Website ($14.95/mo). Rapid Deposit has no monthly fee — just 3% per transaction.';
  if (lower.includes('required') || lower.includes('mandatory'))
    return 'Payments and Register are required for all merchants — they enable core transaction processing and your point-of-sale system. All other apps are optional.';
  if (lower.includes('rapid') || lower.includes('deposit') || lower.includes('next day') || lower.includes('faster'))
    return 'Rapid Deposit gets your funds deposited the next business day instead of the standard 2-3 days. There\'s no monthly fee — just a 3% fee on each transaction you choose to accelerate. You can enable it per-transaction or for all transactions.';
  if (lower.includes('online') || lower.includes('ordering') || lower.includes('qr'))
    return 'Online Ordering lets customers order from your website or by scanning a QR code at your location. It syncs with your Register and inventory automatically. $9.95/mo.';
  if (lower.includes('website') || lower.includes('site'))
    return 'Website Creation builds you a professional business website with your menu, hours, location, and online ordering integration. No coding needed — it\'s ready in minutes. $14.95/mo.';
  if (lower.includes('analytics') || lower.includes('report'))
    return 'Analytics gives you detailed sales reports, trend analysis, category breakdowns, and exportable data. Great for understanding your business performance over time.';
  if (lower.includes('security') || lower.includes('fraud'))
    return 'Security Plus includes advanced fraud detection, chargeback prevention alerts, and dispute management tools. Recommended if you process over $10k/month.';
  if (lower.includes('employee') || lower.includes('staff'))
    return 'Employee Management covers clock-in/out, role-based permissions, shift scheduling, and basic timesheets. Add payroll separately via your plan upgrade.';
  return 'I can help with questions about any app, pricing, billing, or cancellation policies. What would you like to know?';
}

const suggestedQuestions = [
  'What apps are required?',
  'Can I change my payment method?',
  'Tell me about Rapid Deposit',
  'Can I cancel anytime?',
];

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

interface Props { isOpen: boolean; onClose: () => void; onComplete: () => void }

export default function BillingModal({ isOpen, onClose, onComplete }: Props) {
  const [step, setStep] = useState(0);
  const [authorized, setAuthorized] = useState<Set<string>>(new Set(['payments', 'register']));
  const [mobileChat, setMobileChat] = useState(false);
  const [chatMessages, setChatMessages] = useState<ChatMsg[]>([
    { id: 'welcome', role: 'ai', content: "I can help you understand each app and its pricing. Ask me anything about billing, cancellation, or what each app includes." },
  ]);
  const [chatInput, setChatInput] = useState('');
  const [revealing, setRevealing] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  const showConfirm = step === 2;
  const isAppStep = step === 0;
  const isReviewStep = step === 1;

  const toggleApp = (id: string) => {
    const app = apps.find((a) => a.id === id);
    if (app?.required) return;
    setAuthorized((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const monthlyTotal = apps
    .filter((a) => authorized.has(a.id))
    .reduce((sum, a) => sum + a.priceValue, 0);

  useEffect(() => {
    if (chatScrollRef.current) chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
  }, [chatMessages]);

  useEffect(() => {
    if (showConfirm && !revealed) {
      setRevealing(true);
      const timer = setTimeout(() => { setRevealing(false); setRevealed(true); }, 1500);
      return () => clearTimeout(timer);
    }
  }, [showConfirm, revealed]);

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
    setStep(0);
    setAuthorized(new Set(['payments', 'register']));
    setChatMessages([{ id: 'welcome', role: 'ai', content: "I can help you understand each app and its pricing. Ask me anything about billing, cancellation, or what each app includes." }]);
    setRevealing(false);
    setRevealed(false);
    setMobileChat(false);
  };

  const handleComplete = () => { onComplete(); reset(); };
  const handleClose = () => { onClose(); reset(); };
  const goToConfirm = () => { setRevealed(false); setStep(2); };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Authorize Billing" extraWide overflowHidden>
      <div className="flex h-[36rem]">

        {/* ============================================================ */}
        {/*  LEFT: Wizard                                                 */}
        {/* ============================================================ */}
        <div className={`flex-1 flex flex-col min-w-0 overflow-hidden ${mobileChat ? 'hidden lg:flex' : 'flex'}`}>

          {/* Question steps */}
          {!showConfirm && (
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
                {stepsMeta.map((s, i) => {
                  const done = i < step;
                  const active = i === step;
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
                        {i < stepsMeta.length - 1 && <div className={`flex-1 h-0.5 transition-colors duration-300 ${done ? 'bg-emerald-500' : 'bg-gray-200'}`} />}
                      </div>
                      <span className={`text-[10px] font-medium capitalize ${active ? 'text-emerald-600' : done ? 'text-emerald-600' : 'text-gray-400'}`}>{s.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* Step 1: Authorize Apps */}
              {isAppStep && (
                <>
                  <h3 className="text-lg font-display font-semibold text-gray-900 mb-1">Authorize apps</h3>
                  <p className="text-sm text-gray-500 mb-5">Select the apps you'd like to activate. Required apps are pre-selected.</p>

                  <div className="space-y-3">
                    {apps.map((app) => {
                      const active = authorized.has(app.id);
                      return (
                        <button
                          key={app.id}
                          onClick={() => toggleApp(app.id)}
                          className={[
                            'w-full flex items-center gap-4 px-4 py-4 rounded-xl border-2 text-left transition-all duration-200',
                            active
                              ? 'border-emerald-400 bg-emerald-50/80 shadow-sm'
                              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50',
                            app.required ? 'cursor-default' : 'cursor-pointer',
                          ].join(' ')}
                        >
                          <div className={['w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors', active ? 'bg-emerald-200/60' : 'bg-gray-100'].join(' ')}>
                            <app.icon size={18} className={active ? 'text-emerald-700' : 'text-gray-400'} />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <span className={`text-sm font-semibold ${active ? 'text-emerald-800' : 'text-gray-700'}`}>{app.name}</span>
                              {app.required && (
                                <span className="px-1.5 py-0.5 bg-emerald-100 text-emerald-600 text-[9px] font-bold rounded uppercase">Required</span>
                              )}
                            </div>
                            <p className="text-xs text-gray-500 mt-0.5">{app.description}</p>
                          </div>
                          <div className="flex items-center gap-3 flex-shrink-0">
                            <span className={`text-sm font-bold ${active ? 'text-emerald-700' : 'text-gray-400'}`}>{app.price}<span className="text-[10px] font-normal text-gray-400">/mo</span></span>
                            {active && (
                              <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                                <Check size={11} className="text-white" />
                              </div>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex-1" />
                </>
              )}

              {/* Step 2: Authorize billing for DBA */}
              {isReviewStep && (
                <>
                  <h3 className="text-lg font-display font-semibold text-gray-900 mb-1">Authorize billing for Bay Street Coffee</h3>
                  <p className="text-sm text-gray-500 mb-5">Charges will be debited from your bank account on file.</p>

                  <div className="bg-gray-50 rounded-xl p-5 mb-5">
                    <div className="space-y-3">
                      {apps.filter((a) => authorized.has(a.id)).map((app) => (
                        <div key={app.id} className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-emerald-100 flex items-center justify-center">
                              <app.icon size={14} className="text-emerald-600" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-800">{app.name}</p>
                              {app.required && <span className="text-[9px] text-emerald-600 font-bold uppercase">Required</span>}
                            </div>
                          </div>
                          <span className="text-sm font-semibold text-gray-700">{app.price}/mo</span>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-gray-200 mt-4 pt-4 flex justify-between">
                      <span className="text-sm font-bold text-gray-900">Monthly Total</span>
                      <span className="text-lg font-display font-bold text-emerald-600">${monthlyTotal.toFixed(2)}/mo</span>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-5">
                    <h4 className="text-xs font-bold text-gray-700 mb-3 uppercase tracking-wide">Bank Account on File</h4>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-7 bg-emerald-700 rounded flex items-center justify-center">
                        <Landmark size={14} className="text-white" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-800">Chase Business Checking ****4892</p>
                        <p className="text-xs text-gray-500">Routing ****6789</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1" />
                </>
              )}

              {/* Navigation */}
              {!showConfirm && (
                <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-100">
                  <button
                    onClick={() => setStep((s) => s - 1)}
                    disabled={step === 0}
                    className="flex items-center gap-1 px-4 py-2 text-sm text-gray-500 hover:text-gray-700 disabled:opacity-0 transition-all"
                  >
                    <ArrowLeft size={14} /> Back
                  </button>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-gray-400">
                      Total: <span className="font-semibold text-emerald-600">${monthlyTotal.toFixed(2)}/mo</span>
                    </span>

                    {isAppStep ? (
                      <button
                        onClick={() => setStep(1)}
                        className="flex items-center gap-1 px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-all"
                      >
                        Review Billing <ArrowRight size={14} />
                      </button>
                    ) : (
                      <button
                        onClick={goToConfirm}
                        className="flex items-center gap-1 px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-sm font-semibold hover:bg-emerald-700 transition-all"
                      >
                        Authorize Billing <Sparkles size={14} />
                      </button>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Status bar during steps */}
          {!showConfirm && (
            <div className="border-t border-gray-200 bg-gray-50/80 px-6 py-3 flex items-center gap-3 flex-shrink-0">
              <div className="flex gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" style={{ animation: 'pulse-dot 1.4s ease-in-out infinite' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" style={{ animation: 'pulse-dot 1.4s ease-in-out 0.2s infinite' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" style={{ animation: 'pulse-dot 1.4s ease-in-out 0.4s infinite' }} />
              </div>
              <span className="text-xs text-gray-500">{statusMessages[step]}</span>
              <div className="flex-1 h-1 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: `${((step + 1) / stepsMeta.length) * 100}%`,
                    background: 'linear-gradient(90deg, #10B981, #34D399)',
                    backgroundSize: '200% 100%',
                    animation: 'status-shimmer 2s linear infinite',
                  }}
                />
              </div>
            </div>
          )}

          {/* Confirmation reveal */}
          {showConfirm && (
            <div className="flex-1 flex flex-col items-center justify-center p-6">
              {revealing ? (
                <div className="flex flex-col items-center gap-4">
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 rounded-full border-4 border-gray-200" />
                    <div className="absolute inset-0 rounded-full border-4 border-emerald-500 border-t-transparent animate-spin" />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Sparkles size={20} className="text-emerald-600" />
                    </div>
                  </div>
                  <p className="text-sm font-medium text-gray-600">Authorizing your apps...</p>
                  <div className="flex gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" style={{ animation: 'pulse-dot 1s ease-in-out infinite' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" style={{ animation: 'pulse-dot 1s ease-in-out 0.2s infinite' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" style={{ animation: 'pulse-dot 1s ease-in-out 0.4s infinite' }} />
                  </div>
                </div>
              ) : (
                <div className="text-center max-w-sm" style={{ animation: 'plan-reveal 0.5s ease-out both' }}>
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 mb-4">
                    <Check size={28} className="text-emerald-600" />
                  </div>
                  <h3 className="text-xl font-display font-bold text-gray-900 mb-1">Billing authorized!</h3>
                  <p className="text-sm text-gray-500 mb-5">
                    Your apps are active and ready to use. You'll be billed <span className="font-semibold text-emerald-600">${monthlyTotal.toFixed(2)}/mo</span> starting today.
                  </p>

                  <div className="bg-gray-50 rounded-xl p-4 text-left mb-5">
                    {apps.filter((a) => authorized.has(a.id)).map((app) => (
                      <div key={app.id} className="flex items-center justify-between py-1.5">
                        <div className="flex items-center gap-2">
                          <Check size={12} className="text-emerald-500" />
                          <span className="text-sm text-gray-700">{app.name}</span>
                        </div>
                        <span className="text-xs text-gray-500">{app.price}/mo</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={handleComplete}
                    className="w-full py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    Done
                  </button>
                  <button
                    onClick={() => { setStep(0); setRevealed(false); }}
                    className="mt-3 text-xs text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    Change my selections
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ============================================================ */}
        {/*  RIGHT: Chat Panel                                            */}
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
                <span className="text-xs font-semibold text-gray-700">Billing Assistant</span>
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
