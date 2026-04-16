import { useEffect } from 'react';
import { useAuth } from '../context/useAuth';
import { useCredits } from '../context/useCredits';

export default function CreditBadge() {
  const { credits, refreshCredits } = useCredits();
  const { user } = useAuth();

  useEffect(() => {
    if (user) refreshCredits();
  }, [user, refreshCredits]);

  if (!credits) return null;

  const isPro = credits.plan === 'pro' || credits.plan === 'business';

  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm">
      <div className={`w-2 h-2 rounded-full ${isPro ? 'bg-brand-cyan' : 'bg-yellow-400'}`} />
      <span className="text-brand-gray">
        {isPro ? 'Unlimited' : `${credits.credits_remaining} credits`}
      </span>
      <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-brand-electric capitalize">
        {credits.plan}
      </span>
    </div>
  );
}
