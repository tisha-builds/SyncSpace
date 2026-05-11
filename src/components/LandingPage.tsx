import { Link } from 'react-router-dom';
import { ArrowRight, MessageSquare, FileText, Users, Zap, Shield, Globe, Check, Sparkles } from 'lucide-react';

const features = [
  { icon: MessageSquare, title: 'Real-time channels',       desc: 'Instant messaging with typing indicators, reactions, and threaded replies. Zero lag.' },
  { icon: FileText,      title: 'Collaborative docs',       desc: 'Edit documents together live. Full revision history, comments, and smart exports.' },
  { icon: Users,         title: 'Presence & roles',         desc: 'See who\'s online, away, or offline. Granular permissions for every team member.' },
  { icon: Zap,           title: 'Smart notifications',      desc: 'Only get pinged when it matters. AI-filtered alerts cut through the noise.' },
  { icon: Shield,        title: 'Enterprise-grade security',desc: 'End-to-end encryption, SSO, and audit logs. SOC 2 compliant.' },
  { icon: Globe,         title: '50+ integrations',         desc: 'GitHub, Google Drive, Figma, Notion, Jira — connect the tools you already use.' },
];

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    features: ['Up to 10 members', '5 channels', '10 documents', '90-day history'],
    cta: 'Get started',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$12',
    period: 'per seat / month',
    features: ['Unlimited members', 'Unlimited channels', 'Unlimited docs', 'Full history', 'Priority support', 'Custom roles'],
    cta: 'Start free trial',
    highlight: true,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    period: 'contact sales',
    features: ['Everything in Pro', 'SSO / SAML', 'Audit logs', 'SLA guarantee', 'Dedicated CSM', 'On-prem option'],
    cta: 'Contact sales',
    highlight: false,
  },
];

export function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-cloud-100">
        <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-iris-500 flex items-center justify-center">
              <Sparkles size={15} className="text-white" />
            </div>
            <span className="font-display font-bold text-cloud-900">SyncSpace</span>
          </div>
          <div className="hidden md:flex items-center gap-1">
            {['Features', 'Pricing', 'Docs'].map((l) => (
              <a key={l} href={`#${l.toLowerCase()}`} className="px-4 py-2 text-sm text-cloud-500 hover:text-cloud-800 rounded-lg hover:bg-cloud-50 transition-all">
                {l}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <Link to="/app" className="text-sm text-cloud-600 hover:text-cloud-900 font-medium transition-colors">Sign in</Link>
            <Link to="/app" className="btn-primary text-sm py-2">
              Start free <ArrowRight size={14} />
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        {/* BG */}
        <div className="absolute inset-0 dot-grid opacity-40 pointer-events-none" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-iris-100/40 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto px-6 text-center space-y-7">
          <div className="inline-flex items-center gap-2 bg-iris-50 text-iris-600 border border-iris-100 rounded-full px-4 py-1.5 text-xs font-semibold">
            <Sparkles size={11} />
            Real-time collaboration for modern teams
          </div>
          <h1 className="text-6xl md:text-7xl font-display font-bold text-cloud-900 leading-[1.05] text-balance">
            Your team,
            <br />
            <span className="text-iris-500">always in sync.</span>
          </h1>
          <p className="text-xl text-cloud-500 max-w-xl mx-auto leading-relaxed">
            Channels, docs, and presence — all in one beautifully simple workspace. No more scattered emails or missed updates.
          </p>
          <div className="flex items-center justify-center gap-3 flex-wrap">
            <Link to="/app" className="btn-primary px-8 py-3.5 text-base shadow-glow-iris">
              Start for free
              <ArrowRight size={16} />
            </Link>
            <Link to="/app" className="btn-secondary px-8 py-3.5 text-base">
              See a demo
            </Link>
          </div>
          <p className="text-xs text-cloud-400">Free forever · No credit card · Setup in 60 seconds</p>

          {/* App preview */}
          <div className="mt-12 rounded-3xl border border-cloud-200 shadow-lift overflow-hidden mx-auto max-w-5xl">
            <div className="bg-cloud-900 px-5 py-3 flex items-center gap-2">
              {['bg-red-400','bg-amber-400','bg-green-400'].map((c,i) => (
                <div key={i} className={`w-3 h-3 rounded-full ${c}`} />
              ))}
              <div className="flex-1 mx-4 bg-cloud-800 rounded-lg h-5" />
            </div>
            <div className="flex h-64 bg-cloud-50">
              {/* Fake sidebar */}
              <div className="w-48 bg-cloud-900 flex-shrink-0 p-3 space-y-2">
                {['general','design','engineering'].map((ch) => (
                  <div key={ch} className={`flex items-center gap-2 px-2 py-1.5 rounded-lg text-xs ${ch === 'general' ? 'bg-iris-600 text-white' : 'text-cloud-400'}`}>
                    <span>#</span>{ch}
                  </div>
                ))}
              </div>
              {/* Fake messages */}
              <div className="flex-1 p-4 space-y-3">
                {[
                  { name: 'Priya',  color: '#4ecdc4', msg: 'Morning everyone! Sprint review at 3pm ✅', time: '9:01 AM' },
                  { name: 'Alex',   color: '#ff6b8a', msg: 'Onboarding mockups are ready in the design channel!', time: '9:04 AM' },
                  { name: 'Sam',    color: '#ffb347', msg: 'Backend endpoints will be done by 2pm.', time: '9:08 AM' },
                ].map((m) => (
                  <div key={m.name} className="flex items-start gap-2">
                    <div className="w-6 h-6 rounded-full flex-shrink-0 text-white text-[9px] flex items-center justify-center font-bold" style={{ background: m.color }}>
                      {m.name[0]}
                    </div>
                    <div>
                      <div className="flex items-baseline gap-1.5 mb-0.5">
                        <span className="text-xs font-semibold text-cloud-800">{m.name}</span>
                        <span className="text-[10px] text-cloud-400">{m.time}</span>
                      </div>
                      <div className="text-xs text-cloud-600">{m.msg}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 bg-cloud-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-widest text-iris-600">Core features</div>
            <h2 className="text-4xl font-display font-bold text-cloud-900">
              Everything your team needs,
              <br />nothing it doesn't.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <div key={f.title} className="card-hover p-6 space-y-3">
                <div className="w-10 h-10 rounded-xl bg-iris-50 border border-iris-100 flex items-center justify-center">
                  <f.icon size={18} className="text-iris-500" />
                </div>
                <h3 className="font-display font-semibold text-cloud-900">{f.title}</h3>
                <p className="text-sm text-cloud-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14 space-y-3">
            <div className="text-xs font-semibold uppercase tracking-widest text-iris-600">Pricing</div>
            <h2 className="text-4xl font-display font-bold text-cloud-900">Simple, honest pricing</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <div key={plan.name} className={`relative rounded-2xl p-7 border transition-all ${plan.highlight ? 'bg-cloud-900 border-iris-600 shadow-glow-iris' : 'bg-white border-cloud-200 shadow-soft'}`}>
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-iris-500 text-white text-[11px] font-semibold px-3 py-1 rounded-full">
                    Most popular
                  </div>
                )}
                <div className={`text-sm font-semibold mb-1 ${plan.highlight ? 'text-iris-300' : 'text-cloud-400'}`}>{plan.name}</div>
                <div className="flex items-end gap-1 mb-1">
                  <span className={`text-4xl font-display font-bold ${plan.highlight ? 'text-white' : 'text-cloud-900'}`}>{plan.price}</span>
                  <span className={`text-xs mb-1 ${plan.highlight ? 'text-iris-300' : 'text-cloud-400'}`}>/ {plan.period}</span>
                </div>
                <Link to="/app" className={`w-full justify-center mt-5 mb-6 ${plan.highlight ? 'btn-primary block text-center py-2.5 text-sm rounded-xl' : 'btn-secondary block text-center py-2.5 text-sm rounded-xl'}`}>
                  {plan.cta}
                </Link>
                <ul className="space-y-2">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <Check size={13} className={plan.highlight ? 'text-iris-400' : 'text-iris-500'} />
                      <span className={plan.highlight ? 'text-cloud-300' : 'text-cloud-600'}>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-iris-500 relative overflow-hidden">
        <div className="absolute inset-0 dot-grid opacity-10 pointer-events-none" />
        <div className="relative max-w-3xl mx-auto px-6 text-center space-y-6">
          <h2 className="text-4xl font-display font-bold text-white">Ready to sync your team?</h2>
          <p className="text-iris-200">Join thousands of teams already moving faster with SyncSpace.</p>
          <Link to="/app" className="inline-flex items-center gap-2 bg-white text-iris-600 font-semibold px-8 py-3.5 rounded-xl hover:bg-iris-50 transition-colors shadow-lift">
            Start for free <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-cloud-900 text-cloud-400 py-12">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-iris-500 flex items-center justify-center"><Sparkles size={11} className="text-white" /></div>
            <span className="font-display font-bold text-white text-sm">SyncSpace</span>
          </div>
          <span className="text-xs">© 2026 SyncSpace. Built with React + Vite + Socket.IO.</span>
        </div>
      </footer>
    </div>
  );
}
