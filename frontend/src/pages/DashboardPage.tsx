import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/useAuth';
import { fetchDashboard } from '../services/dashboard';
import type { DashboardData } from '../types';
import GlassCard from '../components/GlassCard';
import LoadingSpinner from '../components/LoadingSpinner';

export default function DashboardPage() {
  const { user } = useAuth();
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const result = await fetchDashboard();
      setData(result);
    } catch (err) {
      console.error('Failed to load dashboard:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <LoadingSpinner text="Loading dashboard..." />
      </div>
    );
  }

  const isPro = data?.credits?.plan === 'pro' || data?.credits?.plan === 'business';

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl font-bold text-white mb-2">
            Welcome back, <span className="text-gradient">{user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'}</span>
          </h1>
          <p className="text-brand-gray">Here's your OneClickBG dashboard overview</p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <GlassCard delay={0}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-brand-gray text-sm mb-1">Credits Remaining</p>
                <p className="text-3xl font-bold text-white">
                  {isPro ? '∞' : data?.credits?.credits_remaining ?? 0}
                </p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-brand-electric/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-brand-electric" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
            </div>
          </GlassCard>

          <GlassCard delay={0.1}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-brand-gray text-sm mb-1">Subscription</p>
                <p className="text-3xl font-bold text-white capitalize">{data?.credits?.plan || 'Free'}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-brand-purple/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-brand-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              </div>
            </div>
          </GlassCard>

          <GlassCard delay={0.2}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-brand-gray text-sm mb-1">Images Processed</p>
                <p className="text-3xl font-bold text-white">{data?.recentImages?.length ?? 0}</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-brand-cyan/20 flex items-center justify-center">
                <svg className="w-6 h-6 text-brand-cyan" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Upgrade CTA */}
        {!isPro && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6 mb-10 flex flex-col md:flex-row items-center justify-between gap-4"
          >
            <div>
              <h3 className="text-white font-semibold text-lg">Upgrade to Pro</h3>
              <p className="text-brand-gray text-sm">Get unlimited images, HD quality, and priority processing</p>
            </div>
            <Link to="/pricing" className="btn-brand !py-2 !px-6 shrink-0">
              <span>Upgrade Now →</span>
            </Link>
          </motion.div>
        )}

        {/* Recent Images */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-10"
        >
          <h2 className="text-xl font-bold text-white mb-6">Recent Images</h2>
          {data?.recentImages && data.recentImages.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {data.recentImages.map((img) => (
                <div key={img.id} className="glass-card-hover p-3 group">
                  <div
                    className="rounded-xl overflow-hidden aspect-square mb-3"
                    style={{ background: 'repeating-conic-gradient(rgba(255,255,255,0.06) 0% 25%, transparent 0% 50%) 50% / 16px 16px' }}
                  >
                    <img
                      src={img.processed_url}
                      alt="Processed"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <p className="text-brand-gray text-xs">
                    {new Date(img.created_at).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <div className="glass-card p-12 text-center">
              <p className="text-brand-gray mb-4">No images processed yet</p>
              <Link to="/tool" className="btn-brand !py-2 !px-6 inline-block">
                <span>Start Processing →</span>
              </Link>
            </div>
          )}
        </motion.div>

        {/* Payment History */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h2 className="text-xl font-bold text-white mb-6">Payment History</h2>
          {data?.paymentHistory && data.paymentHistory.length > 0 ? (
            <div className="glass-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-white/10">
                      <th className="text-left py-4 px-6 text-brand-gray text-xs font-medium uppercase">Date</th>
                      <th className="text-left py-4 px-6 text-brand-gray text-xs font-medium uppercase">Plan</th>
                      <th className="text-left py-4 px-6 text-brand-gray text-xs font-medium uppercase">Amount</th>
                      <th className="text-left py-4 px-6 text-brand-gray text-xs font-medium uppercase">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.paymentHistory.map((payment) => (
                      <tr key={payment.id} className="border-b border-white/5 hover:bg-white/[0.02]">
                        <td className="py-4 px-6 text-white text-sm">
                          {new Date(payment.created_at).toLocaleDateString()}
                        </td>
                        <td className="py-4 px-6 text-brand-gray text-sm capitalize">
                          {payment.plan.replace('_', ' ')}
                        </td>
                        <td className="py-4 px-6 text-white text-sm font-medium">
                          ₹{payment.amount}
                        </td>
                        <td className="py-4 px-6">
                          <span className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${
                            payment.status === 'captured'
                              ? 'bg-green-500/20 text-green-400'
                              : 'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {payment.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <div className="glass-card p-8 text-center">
              <p className="text-brand-gray text-sm">No payment history yet</p>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
