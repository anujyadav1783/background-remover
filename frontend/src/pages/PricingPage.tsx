import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import PricingCard from '../components/PricingCard';
import GlassCard from '../components/GlassCard';
import { initiatePayment } from '../services/payment';
import { useAuth } from '../context/useAuth';
import type { PricingPlan } from '../types';

const subscriptionPlans: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 'Free',
    credits: '5 images per day',
    features: [
      'Standard quality output',
      'PNG, JPG, JPEG support',
      'Files up to 5MB',
      'Basic AI processing',
      'Community support',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '₹499',
    period: 'month',
    credits: 'Unlimited images',
    features: [
      'HD quality output',
      'All formats supported (+ WEBP)',
      'Files up to 10MB',
      'Priority AI processing',
      'No watermarks',
      'Download history',
      'Email support',
    ],
    popular: true,
    planKey: 'pro_monthly',
  },
  {
    id: 'business',
    name: 'Business API',
    price: '₹1,999',
    period: 'month',
    credits: 'Unlimited + API Access',
    features: [
      'Everything in Pro',
      'RESTful API access',
      'Batch/bulk processing',
      'Webhook notifications',
      'Premium SLA (99.9%)',
      'Dedicated account manager',
      'Priority support (24/7)',
    ],
    planKey: 'business_monthly',
  },
];

const creditPacks = [
  { id: 'credit_50', name: '50 Credits', price: '₹199', credits: 50, planKey: 'credit_50' },
  { id: 'credit_100', name: '100 Credits', price: '₹349', credits: 100, planKey: 'credit_100', popular: true },
  { id: 'credit_500', name: '500 Credits', price: '₹1,499', credits: 500, planKey: 'credit_500' },
];

export default function PricingPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [paymentStatus, setPaymentStatus] = useState<string>('');

  const handleSelectPlan = (planKey: string) => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Adjust for yearly billing
    let finalKey = planKey;
    if (billingCycle === 'yearly' && planKey.includes('monthly')) {
      finalKey = planKey.replace('monthly', 'yearly');
    }

    initiatePayment(
      finalKey,
      user.email || '',
      () => {
        setPaymentStatus('success');
        setTimeout(() => navigate('/dashboard'), 2000);
      },
      (error) => {
        setPaymentStatus(error);
        setTimeout(() => setPaymentStatus(''), 5000);
      }
    );
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="section-heading">Choose Your Plan</h1>
          <p className="section-subheading">
            Start free and upgrade as your needs grow. Cancel anytime.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-4 p-1 rounded-xl glass-card">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                billingCycle === 'monthly'
                  ? 'bg-brand-gradient text-white shadow-brand'
                  : 'text-brand-gray hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-lg text-sm font-medium transition-all ${
                billingCycle === 'yearly'
                  ? 'bg-brand-gradient text-white shadow-brand'
                  : 'text-brand-gray hover:text-white'
              }`}
            >
              Yearly
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-brand-cyan/20 text-brand-cyan">
                Save 17%
              </span>
            </button>
          </div>
        </motion.div>

        {/* Payment Status */}
        {paymentStatus && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`max-w-xl mx-auto mb-8 p-4 rounded-xl text-center text-sm font-medium ${
              paymentStatus === 'success'
                ? 'bg-green-500/10 border border-green-500/20 text-green-400'
                : 'bg-red-500/10 border border-red-500/20 text-red-400'
            }`}
          >
            {paymentStatus === 'success'
              ? '✅ Payment successful! Redirecting to dashboard...'
              : `❌ ${paymentStatus}`}
          </motion.div>
        )}

        {/* Subscription Plans */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-20">
          {subscriptionPlans.map((plan, index) => {
            const displayPlan = { ...plan };
            if (billingCycle === 'yearly' && plan.planKey) {
              if (plan.id === 'pro') {
                displayPlan.price = '₹4,999';
                displayPlan.period = 'year';
                displayPlan.planKey = 'pro_yearly';
              }
            }
            return (
              <PricingCard
                key={plan.id}
                plan={displayPlan}
                onSelect={handleSelectPlan}
                delay={index * 0.15}
              />
            );
          })}
        </div>

        {/* Credit Packs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
            Or buy <span className="text-gradient">Credit Packs</span>
          </h2>
          <p className="text-brand-gray">One-time purchase. No subscription needed.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
          {creditPacks.map((pack, index) => (
            <GlassCard key={pack.id} hover delay={index * 0.1} className={`text-center ${pack.popular ? 'ring-2 ring-brand-electric' : ''}`}>
              {pack.popular && (
                <div className="text-xs text-brand-electric font-semibold mb-2">BEST VALUE</div>
              )}
              <h3 className="text-xl font-bold text-white mb-1">{pack.name}</h3>
              <p className="text-3xl font-bold text-white mb-1">{pack.price}</p>
              <p className="text-brand-gray text-sm mb-4">one-time</p>
              <p className="text-brand-gray text-xs mb-6">
                ≈ ₹{(parseInt(pack.price.replace(/[₹,]/g, '')) / pack.credits).toFixed(1)} per image
              </p>
              <button
                onClick={() => handleSelectPlan(pack.planKey)}
                className="w-full btn-outline !py-2 text-sm"
              >
                Buy Now
              </button>
            </GlassCard>
          ))}
        </div>

        {/* FAQ note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-brand-gray text-sm mt-16"
        >
          All prices are in INR (₹). Payments processed securely via Razorpay. 
          Need help choosing? <a href="mailto:support@oneclickbg.com" className="text-brand-electric hover:underline">Contact us</a>
        </motion.p>
      </div>
    </div>
  );
}
