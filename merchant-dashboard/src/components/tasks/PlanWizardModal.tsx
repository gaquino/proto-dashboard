import { useState } from 'react';
import { Sparkles, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import Modal from './Modal';

interface PlanWizardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: () => void;
}

const steps = [
  {
    question: 'What type of business do you run?',
    options: [
      { label: 'Restaurant / Cafe', emoji: '\u{1F37D}\u{FE0F}' },
      { label: 'Retail Store', emoji: '\u{1F6CD}\u{FE0F}' },
      { label: 'Services', emoji: '\u{1F488}' },
      { label: 'Other', emoji: '\u{1F4E6}' },
    ],
    multi: false,
  },
  {
    question: "What's your estimated monthly sales volume?",
    options: [
      { label: 'Under $5,000', emoji: '\u{1F4CA}' },
      { label: '$5,000 \u2013 $25,000', emoji: '\u{1F4C8}' },
      { label: '$25,000 \u2013 $100,000', emoji: '\u{1F680}' },
      { label: 'Over $100,000', emoji: '\u{2B50}' },
    ],
    multi: false,
  },
  {
    question: 'Which features matter most to you?',
    options: [
      { label: 'Online Payments', emoji: '\u{1F4B3}' },
      { label: 'Inventory Management', emoji: '\u{1F4E6}' },
      { label: 'Employee Management', emoji: '\u{1F465}' },
      { label: 'Advanced Analytics', emoji: '\u{1F4CA}' },
      { label: 'Customer Loyalty', emoji: '\u{2764}\u{FE0F}' },
    ],
    multi: true,
  },
];

function getRecommendation(answers: Record<number, string[]>) {
  const volume = answers[1]?.[0] ?? '';
  if (volume.includes('100,000') || volume.includes('25,000')) {
    return {
      name: 'Enterprise',
      price: '$149',
      features: [
        'All features included',
        'Priority support',
        'Custom integrations',
        'Dedicated account manager',
      ],
    };
  }
  if (volume.includes('5,000')) {
    return {
      name: 'Professional',
      price: '$79',
      features: [
        'Online payments',
        'Inventory management',
        'Employee accounts (up to 10)',
        'Standard analytics',
      ],
    };
  }
  return {
    name: 'Starter Plus',
    price: '$29',
    features: [
      'In-person payments',
      'Basic inventory',
      '1 employee account',
      'Sales reports',
    ],
  };
}

export default function PlanWizardModal({ isOpen, onClose, onComplete }: PlanWizardModalProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string[]>>({});

  const showResult = currentStep === steps.length;
  const isLastQuestion = currentStep === steps.length - 1;

  const toggleAnswer = (step: number, label: string, multi: boolean) => {
    setAnswers((prev) => {
      const current = prev[step] ?? [];
      if (multi) {
        return {
          ...prev,
          [step]: current.includes(label)
            ? current.filter((a) => a !== label)
            : [...current, label],
        };
      }
      return { ...prev, [step]: [label] };
    });
  };

  const canProceed = (answers[currentStep] ?? []).length > 0;
  const recommendation = showResult ? getRecommendation(answers) : null;

  const handleComplete = () => {
    onComplete();
    setCurrentStep(0);
    setAnswers({});
  };

  const handleClose = () => {
    onClose();
    setCurrentStep(0);
    setAnswers({});
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Plan Recommendation">
      <div className="p-6">
        {/* Step indicator */}
        {!showResult && (
          <div className="flex gap-2 mb-8">
            {steps.map((_, i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                  i <= currentStep ? 'bg-amber-500' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
        )}

        {showResult && recommendation ? (
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 mb-4">
              <Sparkles size={28} className="text-emerald-600" />
            </div>
            <h3 className="text-2xl font-display font-bold text-gray-900 mb-1">
              We recommend
            </h3>
            <p className="text-4xl font-display font-bold text-amber-600 mb-1">
              {recommendation.name}
            </p>
            <p className="text-gray-500 mb-6">{recommendation.price}/month</p>
            <div className="bg-gray-50 rounded-xl p-4 text-left mb-6">
              <ul className="space-y-2">
                {recommendation.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                    <Check size={14} className="text-emerald-500 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={handleComplete}
              className="w-full py-3 bg-emerald-600 text-white rounded-xl font-semibold hover:bg-emerald-700 transition-colors"
            >
              Accept Recommendation
            </button>
          </div>
        ) : (
          <>
            <h3 className="text-xl font-display font-semibold text-gray-900 mb-6">
              {steps[currentStep].question}
            </h3>
            <div className={`grid gap-3 mb-8 ${steps[currentStep].multi ? 'grid-cols-2' : 'grid-cols-2'}`}>
              {steps[currentStep].options.map((opt) => {
                const selected = (answers[currentStep] ?? []).includes(opt.label);
                return (
                  <button
                    key={opt.label}
                    onClick={() =>
                      toggleAnswer(currentStep, opt.label, steps[currentStep].multi)
                    }
                    className={`p-4 rounded-xl border-2 text-left transition-all ${
                      selected
                        ? 'border-amber-400 bg-amber-50 shadow-sm'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <span className="text-2xl mb-2 block">{opt.emoji}</span>
                    <span className="text-sm font-medium text-gray-800">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="flex justify-between">
              <button
                onClick={() => setCurrentStep((s) => s - 1)}
                disabled={currentStep === 0}
                className="flex items-center gap-1 px-4 py-2 text-sm text-gray-500 hover:text-gray-700 disabled:opacity-0 transition-all"
              >
                <ArrowLeft size={14} /> Back
              </button>
              <button
                onClick={() => setCurrentStep((s) => s + 1)}
                disabled={!canProceed}
                className="flex items-center gap-1 px-6 py-2.5 bg-amber-500 text-white rounded-xl text-sm font-semibold hover:bg-amber-600 disabled:opacity-40 transition-all"
              >
                {isLastQuestion ? 'See Recommendation' : 'Next'}{' '}
                <ArrowRight size={14} />
              </button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
