import { useEffect, useRef, useState } from 'react';
import { Check, X, MessageCircle, Award, Users, TrendingUp, Star, HelpCircle } from 'lucide-react';
import { motion, useInView } from 'framer-motion'; // corrected import (assuming you use framer-motion)

type ServiceType = 'local-seo' | 'web-dev' | 'social-media' | 'ppc';

interface Feature {
  name: string;
  starter: string | boolean;
  growth: string | boolean;
  enterprise: string | boolean;
}

const localSEOFeatures: Feature[] = [
  { name: 'Keyword Targeting', starter: '10–20 Keywords', growth: '30–40 Keywords', enterprise: '50+ Keywords' },
  { name: 'Landing Pages', starter: '5 Pages', growth: '10 Pages', enterprise: 'Unlimited' },
  { name: 'GMB & Local', starter: 'Setup & Citations', growth: 'Weekly Management', enterprise: 'Full Voice Search SEO' },
  { name: 'Backlink Authority', starter: '100 Links', growth: '150+ Links', enterprise: '250+ Authority Links' },
  { name: 'Reporting', starter: 'Monthly PDF', growth: 'Live Dashboard', enterprise: 'Predictive ROI Dashboard' },
  { name: 'Support Level', starter: 'Email Support', growth: 'Priority Support', enterprise: 'Dedicated Team' },
];

const webDevFeatures: Feature[] = [
  { name: 'Custom Design', starter: 'Template-Based', growth: 'Semi-Custom', enterprise: 'Fully Custom' },
  { name: 'Pages Included', starter: 'Up to 5', growth: 'Up to 15', enterprise: 'Unlimited' },
  { name: 'CMS Integration', starter: false, growth: 'Basic CMS', enterprise: 'Advanced CMS' },
  { name: 'E-Commerce', starter: false, growth: '50 Products', enterprise: 'Unlimited' },
  { name: 'SEO & Performance', starter: 'Basic', growth: 'Advanced', enterprise: 'Maximum Speed' },
  { name: 'Support', starter: 'Email', growth: 'Priority', enterprise: '24/7 Dedicated' },
];

const socialMediaFeatures: Feature[] = [
  { name: 'Platforms Managed', starter: '2 Platforms', growth: '4 Platforms', enterprise: 'All Platforms' },
  { name: 'Posts Per Month', starter: '12 Posts', growth: '24 Posts', enterprise: '40+ Posts' },
  { name: 'Content Creation', starter: 'Stock Images', growth: 'Custom Graphics', enterprise: 'Pro Photography' },
  { name: 'Stories & Reels', starter: false, growth: '8/Month', enterprise: '20+/Month' },
  { name: 'Ad Management', starter: false, growth: '$2K Spend', enterprise: 'Unlimited' },
  { name: 'Support', starter: 'Email', growth: 'Priority', enterprise: 'Account Manager' },
];

const ppcFeatures: Feature[] = [
  { name: 'Ad Platforms', starter: 'Google Ads', growth: 'Google + Bing', enterprise: 'All Platforms' },
  { name: 'Monthly Ad Spend', starter: '$2,500', growth: '$10,000', enterprise: 'Unlimited' },
  { name: 'Campaigns', starter: '1 Campaign', growth: '3 Campaigns', enterprise: 'Unlimited' },
  { name: 'Landing Pages', starter: false, growth: '2 Pages', enterprise: 'Unlimited' },
  { name: 'A/B Testing', starter: 'Basic', growth: 'Advanced', enterprise: 'AI-Powered' },
  { name: 'Support', starter: 'Email', growth: 'Priority', enterprise: 'Dedicated Specialist' },
];

const services = {
  'local-seo': {
    name: 'Local SEO',
    features: localSEOFeatures,
    tiers: {
      starter: { name: 'SEO Foundation', price: 299, description: 'Perfect for businesses starting their SEO journey' },
      growth: { name: 'Growth Accelerator', price: 449, description: 'For businesses ready to dominate their market' },
      enterprise: { name: 'Market Authority', price: 699, description: 'Industry-leading SEO for market dominance' },
    }
  },
  'web-dev': {
    name: 'Web Development',
    features: webDevFeatures,
    tiers: {
      starter: { name: 'Starter Website', price: 799, description: 'Essential web presence for small businesses', isOneTime: true },
      growth: { name: 'Professional Site', price: 2499, description: 'Advanced features for growing companies', isOneTime: true },
      enterprise: { name: 'Enterprise Solution', price: 4999, description: 'Custom enterprise-grade web solutions', isOneTime: true },
    }
  },
  'social-media': {
    name: 'Social Media Management',
    features: socialMediaFeatures,
    tiers: {
      starter: { name: 'Social Starter', price: 149, description: 'Build your social media presence' },
      growth: { name: 'Social Growth', price: 499, description: 'Accelerate your social engagement' },
      enterprise: { name: 'Social Authority', price: 699, description: 'Complete social media dominance' },
    }
  },
  'ppc': {
    name: 'PPC & Paid Advertising',
    features: ppcFeatures,
    tiers: {
      starter: { name: 'PPC Starter', price: 250, monthlyRetainer: 500, description: 'Get started with paid advertising', isSetupFee: true },
      growth: { name: 'PPC Growth', price: 499, monthlyRetainer: 1200, description: 'Scale your paid campaigns', isSetupFee: true },
      enterprise: { name: 'PPC Enterprise', price: 999, monthlyRetainer: 2500, description: 'Maximum ROI from paid ads', isSetupFee: true },
    }
  },
};

const testimonials = [
  {
    name: 'Sarah Johnson',
    company: 'Urban Fitness Studio',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    content: 'HiveTech transformed our online presence. We saw a 340% increase in local search visibility!',
    rating: 5,
    result: '+340% Traffic'
  },
  {
    name: 'Michael Chen',
    company: 'TechStart Solutions',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    content: 'The web development team delivered beyond expectations. Our conversion rate doubled.',
    rating: 5,
    result: '+200% Conversions'
  },
];

const stats = [
  { label: 'Happy Clients', value: 500, suffix: '+' },
  { label: 'Projects Completed', value: 1200, suffix: '+' },
  { label: 'Average ROI', value: 285, suffix: '%' },
  { label: 'Team Members', value: 45, suffix: '+' }
];

const faqs = [
  {
    question: 'Can I change or cancel my plan at any time?',
    answer: 'Yes! You can upgrade, downgrade, or cancel anytime. We offer a 30-day money-back guarantee.'
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, PayPal, and bank transfers. Enterprise clients can arrange custom invoicing.'
  },
  {
    question: 'Do you offer custom packages?',
    answer: 'Absolutely! Contact our sales team to create a custom solution tailored to your needs.'
  },
  {
    question: 'How long does it take to see results?',
    answer: 'SEO shows improvements in 3-6 months, PPC generates leads within days, and web projects complete in 4-12 weeks.'
  },
];

const featureTooltips: Record<string, string> = {
  'Keyword Targeting': 'Strategic selection of search terms your customers use to find businesses like yours',
  'GMB & Local': 'Google My Business optimization to appear in local search results and Google Maps',
  'Backlink Authority': 'High-quality links from reputable websites that boost your search engine rankings',
  'Real-Time Data': 'Live dashboard showing traffic, rankings, and conversions as they happen',
  'A/B Testing': 'Testing different versions of ads to find what performs best',
  'Remarketing': 'Show ads to people who previously visited your website',
  'CMS Integration': 'Content Management System allowing you to easily update your website',
  'Technical SEO': 'Behind-the-scenes optimization for better search engine crawling and indexing',
  'Community Management': 'Responding to comments, messages, and engaging with your audience',
};

function AnimatedCounter({ value, suffix = '' }: { value: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = value;
      const duration = 2000;
      const increment = end / (duration / 16);

      const timer = setInterval(() => {
        start += increment;
        if (start >= end) {
          setCount(end);
          clearInterval(timer);
        } else {
          setCount(Math.floor(start));
        }
      }, 16);

      return () => clearInterval(timer);
    }
    return undefined;
  }, [isInView, value]);

  return (
    <span ref={ref}>
      {isInView ? count : 0}
      {suffix}
    </span>
  );
}

function FadeInSection({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Pricing() {
  const [selectedService, setSelectedService] = useState<ServiceType>('local-seo');
  const [billingPeriod, setBillingPeriod] = useState<'monthly' | 'annual'>('monthly');
  const [showChat, setShowChat] = useState(false);
  const [hoveredFeature, setHoveredFeature] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const currentService = services[selectedService];

  const getPrice = (basePrice: number) => {
    if (billingPeriod === 'annual') {
      return Math.round(basePrice * 0.85);
    }
    return basePrice;
  };

  const getPriceLabel = (tier: 'starter' | 'growth' | 'enterprise') => {
    const tierData = currentService.tiers[tier];

    if ('isSetupFee' in tierData && tierData.isSetupFee) {
      return 'setup fee';
    }

    if ('isOneTime' in tierData && tierData.isOneTime) {
      return 'one-time';
    }

    return billingPeriod === 'monthly' ? 'month' : 'year';
  };

  const shouldApplyDiscount = (tier: 'starter' | 'growth' | 'enterprise') => {
    const tierData = currentService.tiers[tier];
    return !('isSetupFee' in tierData) && !('isOneTime' in tierData);
  };

  return (
    <div className="min-h-screen bg-white text-[#111111]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 sm:pt-36 pb-16 sm:pb-24">
        <FadeInSection>
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-6xl font-bold mb-6">
              The ideal plan to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-yellow)] to-[var(--accent-yellow-bright)]">
                meet your needs
              </span>
            </h1>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-12">
              Choose from our comprehensive digital marketing services designed to grow your business
            </p>

            <div className="inline-flex items-center bg-white rounded-full p-1 border border-slate-200 shadow-sm">
              <button
                onClick={() => setBillingPeriod('monthly')}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  billingPeriod === 'monthly'
                    ? 'bg-gradient-to-r from-[var(--accent-yellow)] to-[var(--accent-yellow-bright)] text-[var(--bg-dark)] shadow-lg shadow-[var(--accent-yellow)]/40'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Monthly
              </button>
              <button
                onClick={() => setBillingPeriod('annual')}
                className={`px-6 py-2 rounded-full transition-all duration-300 ${
                  billingPeriod === 'annual'
                    ? 'bg-gradient-to-r from-[var(--accent-yellow)] to-[var(--accent-yellow-bright)] text-[var(--bg-dark)] shadow-lg shadow-[var(--accent-yellow)]/40'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Annual
                <span className="ml-2 text-xs bg-[var(--accent-yellow)]/20 text-[var(--accent-yellow)] px-2 py-0.5 rounded-full">
                  Save 15%
                </span>
              </button>
            </div>
          </div>
        </FadeInSection>

        <FadeInSection delay={0.2}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white border border-slate-200 rounded-xl p-6 text-center shadow-sm">
                <div className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-yellow)] to-[var(--accent-yellow-bright)] mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-slate-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </FadeInSection>

        <FadeInSection delay={0.3}>
          <div className="flex flex-wrap justify-center items-center gap-8 mb-16 pb-16 border-b border-slate-200">
            <div className="flex items-center gap-2 text-slate-600">
              <Award className="w-6 h-6 text-[var(--accent-yellow)]" />
              <span>Google Partner</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Award className="w-6 h-6 text-[var(--accent-yellow)]" />
              <span>Meta Business Partner</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Award className="w-6 h-6 text-[var(--accent-yellow)]" />
              <span>HubSpot Certified</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Users className="w-6 h-6 text-[var(--accent-yellow)]" />
              <span>500+ Happy Clients</span>
            </div>
            <div className="flex items-center gap-2 text-slate-600">
              <Star className="w-6 h-6 text-[var(--accent-yellow-bright)]" />
              <span>4.9/5 Rating</span>
            </div>
          </div>
        </FadeInSection>

        <FadeInSection delay={0.4}>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {(Object.keys(services) as ServiceType[]).map((serviceKey) => (
              <button
                key={serviceKey}
                onClick={() => setSelectedService(serviceKey)}
                className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                  selectedService === serviceKey
                    ? 'bg-gradient-to-r from-[var(--accent-yellow)] to-[var(--accent-yellow-bright)] text-[var(--bg-dark)] shadow-lg shadow-[var(--accent-yellow)]/30'
                    : 'bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                {services[serviceKey].name}
              </button>
            ))}
          </div>
        </FadeInSection>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          <FadeInSection delay={0.5}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white border border-slate-200 rounded-2xl p-8 hover:border-slate-300 transition-all duration-300 shadow-sm relative"
            >
              <h3 className="text-2xl font-bold mb-2">{currentService.tiers.starter.name}</h3>
              <p className="text-slate-600 mb-6">{currentService.tiers.starter.description}</p>
              <div className="mb-8">
                {'monthlyRetainer' in currentService.tiers.starter ? (
                  <div>
                    <div className="mb-3">
                      <span className="text-3xl font-bold">${currentService.tiers.starter.price}</span>
                      <span className="text-slate-600 ml-2">setup fee</span>
                    </div>
                    <div className="text-slate-500 text-sm mb-1">+</div>
                    <div>
                      <span className="text-4xl font-bold">
                        ${shouldApplyDiscount('starter') ? getPrice(currentService.tiers.starter.monthlyRetainer!) : currentService.tiers.starter.monthlyRetainer}
                      </span>
                      <span className="text-slate-600 ml-2">/{billingPeriod === 'monthly' ? 'month' : 'year'}</span>
                    </div>
                  </div>
                ) : (
                  <div>
                    <span className="text-5xl font-bold">
                      ${shouldApplyDiscount('starter') ? getPrice(currentService.tiers.starter.price) : currentService.tiers.starter.price}
                    </span>
                    <span className="text-slate-600 ml-2">/{getPriceLabel('starter')}</span>
                  </div>
                )}
              </div>
              <button className="w-full py-3 px-6 rounded-lg border-2 border-slate-200 hover:border-slate-300 font-semibold transition-all duration-300 hover:bg-slate-50">
                Get Started
              </button>
            </motion.div>
          </FadeInSection>

          <FadeInSection delay={0.6}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-gradient-to-br from-[var(--accent-yellow)]/10 to-[var(--accent-yellow-bright)]/10 border-2 border-[var(--accent-yellow)] border-t-4 rounded-2xl p-8 relative transform lg:scale-105 shadow-xl shadow-[var(--accent-yellow)]/20"
            >
              {/* Centered "Most Popular" badge on top border */}
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-10">
                <span className="bg-gradient-to-r from-[var(--accent-yellow)] to-[var(--accent-yellow-bright)] text-[var(--bg-dark)] px-3 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg flex items-center gap-1.5 whitespace-nowrap">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  Most Popular
                </span>
              </div>

              <h3 className="text-2xl font-bold mb-2">{currentService.tiers.growth.name}</h3>
              <p className="text-slate-700 mb-6">{currentService.tiers.growth.description}</p>
              <div className="mb-8">
                {'monthlyRetainer' in currentService.tiers.growth ? (
                  <div>
                    <div className="mb-3">
                      <span className="text-3xl font-bold">${currentService.tiers.growth.price}</span>
                      <span className="text-slate-700 ml-2">setup fee</span>
                    </div>
                    <div className="text-slate-600 text-sm mb-1">+</div>
                    <div>
                      <span className="text-4xl font-bold">
                        ${shouldApplyDiscount('growth') ? getPrice(currentService.tiers.growth.monthlyRetainer!) : currentService.tiers.growth.monthlyRetainer}
                      </span>
                      <span className="text-slate-700 ml-2">/{billingPeriod === 'monthly' ? 'month' : 'year'}</span>
                    </div>
                  </div>
                ) : (
                  <div>
                    <span className="text-5xl font-bold">
                      ${shouldApplyDiscount('growth') ? getPrice(currentService.tiers.growth.price) : currentService.tiers.growth.price}
                    </span>
                    <span className="text-slate-700 ml-2">/{getPriceLabel('growth')}</span>
                  </div>
                )}
              </div>
              <button className="w-full py-3 px-6 rounded-lg bg-gradient-to-r from-[var(--accent-yellow)] to-[var(--accent-yellow-bright)] hover:from-[var(--accent-yellow)] hover:to-[var(--accent-yellow-bright)] text-[var(--bg-dark)] font-semibold transition-all duration-300 shadow-lg shadow-[var(--accent-yellow)]/40">
                Get Started Now
              </button>
            </motion.div>
          </FadeInSection>

          <FadeInSection delay={0.3}>
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="bg-white border border-slate-200 rounded-2xl p-8 hover:border-slate-300 transition-all duration-300 shadow-sm relative"
            >
              <h3 className="text-2xl font-bold mb-2">{currentService.tiers.enterprise.name}</h3>
              <p className="text-slate-600 mb-6">{currentService.tiers.enterprise.description}</p>
              <div className="mb-8">
                {'monthlyRetainer' in currentService.tiers.enterprise ? (
                  <div>
                    <div className="mb-3">
                      <span className="text-3xl font-bold">${currentService.tiers.enterprise.price}</span>
                      <span className="text-slate-600 ml-2">setup fee</span>
                    </div>
                    <div className="text-slate-500 text-sm mb-1">+</div>
                    <div>
                      <span className="text-4xl font-bold">
                        ${shouldApplyDiscount('enterprise') ? getPrice(currentService.tiers.enterprise.monthlyRetainer!) : currentService.tiers.enterprise.monthlyRetainer}
                      </span>
                      <span className="text-slate-600 ml-2">/{billingPeriod === 'monthly' ? 'month' : 'year'}</span>
                    </div>
                  </div>
                ) : (
                  <div>
                    <span className="text-5xl font-bold">
                      ${shouldApplyDiscount('enterprise') ? getPrice(currentService.tiers.enterprise.price) : currentService.tiers.enterprise.price}
                    </span>
                    <span className="text-slate-600 ml-2">/{getPriceLabel('enterprise')}</span>
                  </div>
                )}
              </div>
              <button className="w-full py-3 px-6 rounded-lg border-2 border-slate-200 hover:border-slate-300 font-semibold transition-all duration-300 hover:bg-slate-50">
                Contact Sales
              </button>
            </motion.div>
          </FadeInSection>
        </div>

        {/* The rest of the component remains unchanged */}
        <FadeInSection delay={0.3}>
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-8 overflow-x-auto shadow-sm">
            <h2 className="text-3xl font-bold mb-8 text-center">Compare Features</h2>

            <div className="block lg:hidden space-y-6">
              {['starter', 'growth', 'enterprise'].map((tier) => (
                <div key={tier} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                  <h3 className="text-xl font-bold mb-4 capitalize text-[var(--accent-yellow)]">
                    {currentService.tiers[tier as keyof typeof currentService.tiers].name}
                  </h3>
                  <div className="space-y-3">
                    {currentService.features.map((feature, index) => (
                      <div key={index} className="flex justify-between items-start">
                        <span className="text-slate-600 text-sm flex-1">{feature.name}</span>
                        <div className="ml-4">
                          {typeof feature[tier as keyof Feature] === 'boolean' ? (
                            feature[tier as keyof Feature] ? (
                              <Check className="w-5 h-5 text-[var(--accent-yellow)]" />
                            ) : (
                              <X className="w-5 h-5 text-slate-600" />
                            )
                          ) : (
                            <span className="text-slate-800 text-sm text-right">
                              {feature[tier as keyof Feature] as string}
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="hidden lg:block">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-4 px-4 text-slate-600 font-semibold">Feature</th>
                    <th className="text-left py-4 px-4 text-slate-600 font-semibold">{currentService.tiers.starter.name}</th>
                    <th className="text-left py-4 px-4 text-[var(--accent-yellow)] font-semibold">{currentService.tiers.growth.name}</th>
                    <th className="text-left py-4 px-4 text-slate-600 font-semibold">{currentService.tiers.enterprise.name}</th>
                  </tr>
                </thead>
                <tbody>
                  {currentService.features.map((feature, index) => (
                    <tr
                      key={index}
                      className="border-b border-slate-100 hover:bg-slate-50 transition-colors"
                    >
                      <td className="py-4 px-4 font-medium text-slate-700 relative">
                        <div className="flex items-center gap-2">
                          {feature.name}
                          {featureTooltips[feature.name] && (
                            <div
                              className="relative"
                              onMouseEnter={() => setHoveredFeature(feature.name)}
                              onMouseLeave={() => setHoveredFeature(null)}
                            >
                              <HelpCircle className="w-4 h-4 text-slate-500 cursor-help" />
                              {hoveredFeature === feature.name && (
                                <div className="absolute left-0 bottom-full mb-2 w-64 bg-white border border-slate-200 rounded-lg p-3 text-sm text-slate-700 font-normal z-10 shadow-xl">
                                  {featureTooltips[feature.name]}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        {typeof feature.starter === 'boolean' ? (
                          feature.starter ? (
                            <Check className="w-5 h-5 text-[var(--accent-yellow)]" />
                          ) : (
                            <X className="w-5 h-5 text-slate-600" />
                          )
                        ) : (
                          <span className="text-slate-600">{feature.starter}</span>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        {typeof feature.growth === 'boolean' ? (
                          feature.growth ? (
                            <Check className="w-5 h-5 text-[var(--accent-yellow)]" />
                          ) : (
                            <X className="w-5 h-5 text-slate-600" />
                          )
                        ) : (
                          <span className="text-slate-800">{feature.growth}</span>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        {typeof feature.enterprise === 'boolean' ? (
                          feature.enterprise ? (
                            <Check className="w-5 h-5 text-[var(--accent-yellow)]" />
                          ) : (
                            <X className="w-5 h-5 text-slate-600" />
                          )
                        ) : (
                          <span className="text-slate-600">{feature.enterprise}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </FadeInSection>

        <FadeInSection delay={0.3}>
          <div className="mt-32 mb-16">
            <h2 className="text-4xl font-bold text-center mb-4">
              Trusted by{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--accent-yellow)] to-[var(--accent-yellow-bright)]">
                industry leaders
              </span>
            </h2>
            <p className="text-center text-slate-600 mb-12 text-xl">
              See what our clients have to say about working with us
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {testimonials.map((testimonial, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white border border-slate-200 rounded-2xl p-8 hover:border-[var(--accent-yellow)]/40 transition-all duration-300 shadow-sm"
                >
                  <div className="flex items-center gap-4 mb-4">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-14 h-14 rounded-full object-cover"
                    />
                    <div>
                      <h4 className="font-semibold">{testimonial.name}</h4>
                      <p className="text-sm text-slate-600">{testimonial.company}</p>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-[var(--accent-yellow)] text-[var(--accent-yellow)]" />
                    ))}
                  </div>

                  <p className="text-slate-700 mb-4">{testimonial.content}</p>

                  <div className="inline-flex items-center gap-2 bg-[var(--accent-yellow)]/10 text-[var(--accent-yellow)] px-3 py-1 rounded-full text-sm">
                    <TrendingUp className="w-4 h-4" />
                    {testimonial.result}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeInSection>

        <FadeInSection delay={0.6}>
          <div className="mt-24">
            <h2 className="text-4xl font-bold text-center mb-4">Frequently Asked Questions</h2>
            <p className="text-center text-slate-600 mb-12 text-xl">Everything you need to know about our services</p>

            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-slate-300 transition-colors shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full text-left p-6 flex justify-between items-center gap-4"
                  >
                    <h3 className="font-semibold text-lg">{faq.question}</h3>
                    <motion.div
                      animate={{ rotate: openFaq === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <svg className="w-5 h-5 text-[var(--accent-yellow)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </motion.div>
                  </button>

                  <motion.div
                    initial={false}
                    animate={{
                      height: openFaq === index ? 'auto' : 0,
                      opacity: openFaq === index ? 1 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="px-6 pb-6 text-slate-600 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeInSection>

        <FadeInSection delay={0.1}>
          <div className="mt-32 text-center">
            <div className="bg-gradient-to-r from-[var(--accent-yellow)]/10 to-[var(--accent-yellow-bright)]/10 border border-[var(--accent-yellow)]/40 rounded-2xl p-12">
              <h2 className="text-3xl font-bold mb-4">Ready to grow your business?</h2>
              <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
                Join hundreds of businesses that trust HiveTech Solutions for their digital marketing needs
              </p>
              <button className="bg-gradient-to-r from-[var(--accent-yellow)] to-[var(--accent-yellow-bright)] text-[var(--bg-dark)] font-semibold py-4 px-8 rounded-lg transition-all duration-300 shadow-lg shadow-[var(--accent-yellow)]/40">
                Schedule a Free Consultation
              </button>
            </div>
          </div>
        </FadeInSection>
      </div>

      <div className="fixed bottom-6 right-6 z-50">
        {showChat ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="bg-white border border-slate-200 rounded-2xl shadow-2xl w-80 sm:w-96 overflow-hidden"
          >
            <div className="bg-gradient-to-r from-[var(--accent-yellow)] to-[var(--accent-yellow-bright)] p-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <MessageCircle className="w-6 h-6 text-[var(--bg-dark)]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--bg-dark)]">Chat with us</h3>
                  <p className="text-xs text-[#3A3000]">We typically reply in minutes</p>
                </div>
              </div>
              <button
                onClick={() => setShowChat(false)}
                className="text-[var(--bg-dark)] hover:bg-white/30 rounded-full p-1 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6 h-64 bg-slate-50 flex items-center justify-center">
              <p className="text-slate-600 text-center">
                Chat functionality would be integrated here.<br />
                Connect your preferred chat service.
              </p>
            </div>

            <div className="p-4 bg-white border-t border-slate-200">
              <input
                type="text"
                placeholder="Type your message..."
                className="w-full bg-white border border-slate-200 rounded-lg px-4 py-2 text-slate-900 placeholder-slate-500 focus:outline-none focus:border-[var(--accent-yellow)]"
              />
            </div>
          </motion.div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setShowChat(true)}
            className="bg-gradient-to-r from-[var(--accent-yellow)] to-[var(--accent-yellow-bright)] text-[var(--bg-dark)] rounded-full p-4 shadow-2xl shadow-[var(--accent-yellow)]/40 hover:shadow-[var(--accent-yellow)]/60 transition-all duration-300"
          >
            <MessageCircle className="w-6 h-6" />
          </motion.button>
        )}
      </div>
    </div>
  );
}