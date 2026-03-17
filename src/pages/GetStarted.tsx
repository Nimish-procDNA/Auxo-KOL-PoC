import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Users, Globe, Network, BarChart3, Shield } from 'lucide-react';
import auxoLogo from '@/assets/auxo-logo.png';

const GetStarted = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'linear-gradient(160deg, hsl(213 80% 20%) 0%, hsl(213 85% 35%) 40%, hsl(213 75% 45%) 100%)' }}>
      {/* Top bar */}
      <header className="px-8 py-4 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3"
        >
          <img src={auxoLogo} alt="AUXO" className="h-9" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center gap-4"
        >
          <span className="text-sm text-primary-foreground/60 hidden md:block">KOL Intelligence Suite</span>
          <div className="w-8 h-8 rounded-full bg-primary-foreground/15 flex items-center justify-center">
            <span className="text-xs font-semibold text-primary-foreground">U</span>
          </div>
        </motion.div>
      </header>

      {/* Hero Section */}
      <div className="flex-1 flex items-center">
        <div className="w-full max-w-7xl mx-auto px-8 grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - Text */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-foreground/10 border border-primary-foreground/15 mb-8">
                <div className="w-1.5 h-1.5 rounded-full bg-primary-foreground/60 animate-pulse" />
                <span className="text-xs font-medium text-primary-foreground/70 tracking-wider uppercase">Pharma Intelligence Platform</span>
              </div>
              <h1 className="text-4xl lg:text-5xl font-bold text-primary-foreground leading-[1.15] mb-5">
                Strategic KOL Identification & Engagement
              </h1>
              <p className="text-base text-primary-foreground/60 leading-relaxed mb-8 max-w-lg">
                Discover key opinion leaders, map influence networks, and unlock actionable insights across therapeutic areas with data-driven precision.
              </p>
              <motion.button
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.4 }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('/therapy-area')}
                className="inline-flex items-center gap-3 px-7 py-3.5 rounded-lg bg-primary-foreground text-foreground font-semibold text-sm shadow-lg hover:shadow-xl transition-all"
              >
                Get Started
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </motion.div>
          </div>

          {/* Right - Feature cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: Users, title: 'KOL Profiling', desc: 'Identify, rank and tier opinion leaders by influence and activity', color: 'from-primary-foreground/15 to-primary-foreground/5' },
              { icon: Globe, title: 'Geographic Mapping', desc: 'Visualize KOL distribution across regions and institutions', color: 'from-primary-foreground/12 to-primary-foreground/5' },
              { icon: Network, title: 'Network Analysis', desc: 'Map relationships, co-authorships and collaborative networks', color: 'from-primary-foreground/12 to-primary-foreground/5' },
              { icon: BarChart3, title: 'Data Analytics', desc: 'Publication metrics, H-index analysis and trend tracking', color: 'from-primary-foreground/15 to-primary-foreground/5' },
            ].map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
                className={`p-5 rounded-xl bg-gradient-to-br ${f.color} border border-primary-foreground/10 backdrop-blur-sm`}
              >
                <div className="w-9 h-9 rounded-lg bg-primary-foreground/10 flex items-center justify-center mb-3">
                  <f.icon className="w-4.5 h-4.5 text-primary-foreground/80" />
                </div>
                <h3 className="font-semibold text-primary-foreground text-sm mb-1.5">{f.title}</h3>
                <p className="text-xs text-primary-foreground/50 leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="px-8 py-4 flex items-center justify-between border-t border-primary-foreground/10"
      >
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <Shield className="w-3.5 h-3.5 text-primary-foreground/40" />
            <span className="text-xs text-primary-foreground/40">HIPAA Compliant</span>
          </div>
          <span className="text-xs text-primary-foreground/30">|</span>
          <span className="text-xs text-primary-foreground/40">Powered by AUXO Analytics</span>
        </div>
        <span className="text-xs text-primary-foreground/30">v2.4.1</span>
      </motion.div>
    </div>
  );
};

export default GetStarted;
