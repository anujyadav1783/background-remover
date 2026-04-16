import { motion } from 'framer-motion';
import type { PricingPlan } from '../types';

interface PricingCardProps {
  plan: PricingPlan;
  onSelect: (planKey: string) => void;
  delay?: number;
}

export default function PricingCard({ plan, onSelect, delay = 0 }: PricingCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className={`relative glass-card-hover p-8 flex flex-col ${
        plan.popular
          ? 'ring-2 ring-brand-electric shadow-brand-lg scale-105'
          : ''
      }`}
    >
      {plan.popular && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-brand-gradient text-white text-xs font-semibold">
          Most Popular
        </div>
      )}

      <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>

      <div className="mb-6">
        <span className="text-4xl font-bold text-white">{plan.price}</span>
        {plan.period && (
          <span className="text-brand-gray text-sm ml-1">/{plan.period}</span>
        )}
      </div>

      <p className="text-brand-gray text-sm mb-6">{plan.credits}</p>

      <ul className="space-y-3 mb-8 flex-grow">
        {plan.features.map((feature, index) => (
          <li key={index} className="flex items-start gap-3 text-sm">
            <svg className="w-5 h-5 text-brand-cyan shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            <span className="text-brand-gray">{feature}</span>
          </li>
        ))}
      </ul>

      <button
        onClick={() => plan.planKey && onSelect(plan.planKey)}
        id={`pricing-select-${plan.id}`}
        className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 ${
          plan.popular
            ? 'btn-brand'
            : 'btn-outline'
        }`}
      >
        <span>{plan.price === 'Free' ? 'Get Started' : 'Subscribe Now'}</span>
      </button>
    </motion.div>
  );
}
