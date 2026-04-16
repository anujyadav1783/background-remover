import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import GlassCard from '../components/GlassCard';
import TestimonialCard from '../components/TestimonialCard';
import FAQAccordion from '../components/FAQAccordion';
import PricingCard from '../components/PricingCard';
import type { PricingPlan } from '../types';

const features = [
  {
    icon: '⚡',
    title: 'Lightning Fast',
    description: 'Remove backgrounds in under 5 seconds with our advanced AI processing engine.',
  },
  {
    icon: '🎯',
    title: 'Pixel Perfect',
    description: 'AI detects edges with incredible precision — even hair, fur, and transparent objects.',
  },
  {
    icon: '🖼️',
    title: 'HD Quality',
    description: 'Export full-resolution transparent PNGs. No quality loss, no watermarks.',
  },
  {
    icon: '🔒',
    title: 'Secure & Private',
    description: 'Your images are encrypted and automatically deleted after processing.',
  },
  {
    icon: '📱',
    title: 'Works Everywhere',
    description: 'Fully responsive — works on desktop, tablet, and mobile browsers.',
  },
  {
    icon: '🔗',
    title: 'API Access',
    description: 'Business plan includes RESTful API for bulk processing and integration.',
  },
];

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'E-commerce Owner',
    content: 'OneClickBG saved me hours of manual editing. The quality is indistinguishable from Photoshop — but it takes 3 seconds instead of 30 minutes.',
    avatar: 'SC',
    rating: 5,
  },
  {
    name: 'Rahul Sharma',
    role: 'Graphic Designer',
    content: 'I was skeptical, but the edge detection is genuinely impressive. Even complex backgrounds are handled perfectly.',
    avatar: 'RS',
    rating: 5,
  },
  {
    name: 'Emily Ross',
    role: 'Marketing Lead',
    content: 'We process hundreds of product images weekly. The API access on the Business plan is a game-changer for our workflow.',
    avatar: 'ER',
    rating: 5,
  },
];

const faqItems = [
  {
    question: 'What image formats are supported?',
    answer: 'OneClickBG supports PNG, JPG, JPEG, and WEBP formats. The maximum file size is 10MB per image.',
  },
  {
    question: 'How does the free plan work?',
    answer: 'The free plan gives you 5 background removals per day. No credit card required. Images are processed at standard quality.',
  },
  {
    question: 'Can I use the processed images commercially?',
    answer: 'Absolutely! All processed images are yours to use however you want — personal, commercial, or for clients.',
  },
  {
    question: 'How accurate is the AI?',
    answer: 'Our AI model achieves 98%+ accuracy on most images, including complex subjects like hair, fur, glass, and semi-transparent objects.',
  },
  {
    question: 'Is there an API for bulk processing?',
    answer: 'Yes! The Business plan includes API access for automated bulk processing. Perfect for e-commerce platforms and design tools.',
  },
  {
    question: 'What happens to my images after processing?',
    answer: 'Your images are encrypted during processing and automatically deleted from our servers within 1 hour. We never store or share your data.',
  },
];

const pricingPlans: PricingPlan[] = [
  {
    id: 'free',
    name: 'Free',
    price: 'Free',
    credits: '5 images per day',
    features: ['Standard quality', 'PNG, JPG support', 'Up to 5MB files', 'Basic processing'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: '₹499',
    period: 'month',
    credits: 'Unlimited images',
    features: ['HD quality output', 'All formats supported', 'Up to 10MB files', 'Priority processing', 'No watermarks'],
    popular: true,
    planKey: 'pro_monthly',
  },
  {
    id: 'business',
    name: 'Business API',
    price: '₹1,999',
    period: 'month',
    credits: 'Unlimited + API',
    features: ['Everything in Pro', 'RESTful API access', 'Bulk processing', 'Webhook support', 'Premium SLA', 'Dedicated support'],
    planKey: 'business_monthly',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32 lg:py-40">
        {/* Background glow orbs */}
        <div className="glow-orb w-[500px] h-[500px] bg-brand-electric top-0 left-1/4" />
        <div className="glow-orb w-[400px] h-[400px] bg-brand-purple top-20 right-1/4" />
        <div className="glow-orb w-[300px] h-[300px] bg-brand-cyan bottom-0 left-1/3" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-brand-gray mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-brand-cyan animate-pulse" />
              AI-Powered Background Removal
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6"
            >
              Remove Background{' '}
              <span className="text-gradient">in One Click</span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-lg md:text-xl text-brand-gray max-w-2xl mx-auto mb-10"
            >
              Professional-quality background removal powered by AI. Upload your image, 
              get a perfect transparent PNG in seconds. No design skills needed.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to="/tool"
                className="btn-brand text-lg !py-4 !px-8 w-full sm:w-auto"
                id="hero-upload-btn"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  Upload Image
                </span>
              </Link>
              <Link
                to="/signup"
                className="btn-outline text-lg !py-4 !px-8 w-full sm:w-auto"
                id="hero-try-free-btn"
              >
                Try Free →
              </Link>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-16 flex items-center justify-center gap-8 md:gap-16 text-center"
            >
              {[
                { value: '2M+', label: 'Images Processed' },
                { value: '50K+', label: 'Happy Users' },
                { value: '98%', label: 'Accuracy' },
              ].map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl md:text-3xl font-bold text-gradient">{stat.value}</p>
                  <p className="text-brand-gray text-sm mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Before/After Preview */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-20 max-w-4xl mx-auto"
          >
            <div className="glass-card p-4 md:p-6 shadow-glass-lg rounded-3xl">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-gray-800 to-gray-900 aspect-[4/3] flex items-center justify-center">
                  <div className="text-center p-6">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-2xl bg-white/10 flex items-center justify-center">
                      <svg className="w-12 h-12 text-brand-gray" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                    </div>
                    <p className="text-brand-gray text-sm">Original Image</p>
                    <p className="text-white/40 text-xs mt-1">With Background</p>
                  </div>
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-medium">
                    Before
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden aspect-[4/3] flex items-center justify-center" style={{ background: 'repeating-conic-gradient(rgba(255,255,255,0.06) 0% 25%, transparent 0% 50%) 50% / 24px 24px' }}>
                  <div className="text-center p-6">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-2xl bg-brand-electric/10 flex items-center justify-center">
                      <svg className="w-12 h-12 text-brand-electric" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-brand-gray text-sm">Processed Image</p>
                    <p className="text-white/40 text-xs mt-1">Transparent PNG</p>
                  </div>
                  <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-brand-cyan/20 text-brand-cyan text-xs font-medium">
                    After
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-32 relative" id="features-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-heading"
          >
            Why Choose OneClickBG?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subheading"
          >
            Industry-leading AI technology meets beautiful simplicity
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <GlassCard key={feature.title} hover delay={index * 0.1}>
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-white font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-brand-gray text-sm leading-relaxed">{feature.description}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 md:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-heading"
          >
            How It Works
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subheading"
          >
            Three simple steps to a perfect transparent image
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: '01', title: 'Upload', description: 'Drag & drop or select your image. We support PNG, JPG, JPEG, and WEBP up to 10MB.', icon: '📤' },
              { step: '02', title: 'AI Processes', description: 'Our AI analyzes every pixel, detecting edges with precision to separate foreground from background.', icon: '🤖' },
              { step: '03', title: 'Download', description: 'Get your transparent PNG instantly. Full resolution, no watermarks, ready to use anywhere.', icon: '📥' },
            ].map((item, index) => (
              <GlassCard key={item.step} delay={index * 0.2} className="text-center relative">
                <div className="text-5xl mb-4">{item.icon}</div>
                <div className="text-brand-electric font-mono text-sm mb-2">Step {item.step}</div>
                <h3 className="text-white font-bold text-xl mb-3">{item.title}</h3>
                <p className="text-brand-gray text-sm leading-relaxed">{item.description}</p>
                {index < 2 && (
                  <div className="hidden md:block absolute top-1/2 -right-5 text-brand-electric text-2xl">→</div>
                )}
              </GlassCard>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Preview */}
      <section className="py-20 md:py-32 relative" id="pricing-preview">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-heading"
          >
            Simple, Transparent Pricing
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subheading"
          >
            Start free. Upgrade when you need more.
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <PricingCard
                key={plan.id}
                plan={plan}
                onSelect={() => {}}
                delay={index * 0.15}
              />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="text-center mt-10"
          >
            <Link to="/pricing" className="text-brand-electric hover:underline text-sm font-medium">
              View all plans & credit packs →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-heading"
          >
            Loved by Creators
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subheading"
          >
            Join thousands of designers, marketers, and businesses
          </motion.p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, index) => (
              <TestimonialCard key={t.name} {...t} delay={index * 0.15} />
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-32" id="faq-section">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="section-heading"
          >
            Frequently Asked Questions
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="section-subheading"
          >
            Got questions? We've got answers.
          </motion.p>

          <FAQAccordion items={faqItems} />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 md:py-32 relative">
        <div className="glow-orb w-[600px] h-[600px] bg-brand-electric top-0 left-1/2 -translate-x-1/2" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-12 md:p-16 rounded-3xl"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Ready to Remove <span className="text-gradient">Backgrounds?</span>
            </h2>
            <p className="text-brand-gray text-lg mb-8 max-w-xl mx-auto">
              Join 50,000+ creators using OneClickBG. Start with 5 free images today.
            </p>
            <Link
              to="/tool"
              className="btn-brand text-lg !py-4 !px-10 inline-block"
              id="cta-get-started"
            >
              <span>Get Started Free →</span>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
