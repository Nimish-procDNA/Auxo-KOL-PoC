import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, ChevronDown } from 'lucide-react';
import { therapyAreas } from '@/data/kolData';
import auxoLogo from '@/assets/auxo-logo.png';

const TherapyArea = () => {
  const navigate = useNavigate();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between px-6 h-14 kol-gradient-dark">
        <div className="flex items-center gap-6">
          <img src={auxoLogo} alt="AUXO" className="h-8" />
          <nav className="hidden md:flex items-center gap-1 ml-4">
            <button onClick={() => navigate('/')} className="px-4 py-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Home</button>
            <span className="px-4 py-2 text-sm text-primary-foreground font-semibold border-b-2 border-primary-foreground">Therapy Areas</span>
          </nav>
        </div>
        <div className="w-8 h-8 rounded-full bg-primary-foreground/15 flex items-center justify-center">
          <span className="text-xs font-semibold text-primary-foreground">U</span>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="px-6 py-2.5 bg-card border-b border-border">
        <div className="flex items-center gap-1.5 text-xs">
          <button onClick={() => navigate('/')} className="text-muted-foreground hover:text-foreground transition-colors">Home</button>
          <ChevronRight className="w-3 h-3 text-muted-foreground" />
          <span className="text-primary font-medium">Therapy Areas</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 py-10">
        <div className="max-w-5xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
            <h1 className="text-2xl font-bold text-foreground mb-2">Select Therapy Area</h1>
            <p className="text-sm text-muted-foreground">Choose a therapeutic area to explore KOL insights and analytics</p>
          </motion.div>

          <div className="space-y-3">
            {therapyAreas.map((area, i) => (
              <motion.div
                key={area.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.3 }}
              >
                <div className={`rounded-lg border bg-card overflow-hidden transition-all duration-200 ${expandedId === area.id ? 'border-primary shadow-md' : 'border-border hover:border-primary/40'}`}>
                  {/* Card header - clickable to expand */}
                  <button
                    onClick={() => setExpandedId(expandedId === area.id ? null : area.id)}
                    className="w-full text-left px-6 py-5 flex items-center gap-5 group"
                  >
                    <div className="text-3xl">{area.icon}</div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-semibold text-card-foreground">{area.name}</h3>
                      <p className="text-xs text-muted-foreground">{area.subAreas.length} sub-areas available</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <motion.div
                        animate={{ rotate: expandedId === area.id ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <ChevronDown className="w-5 h-5 text-muted-foreground" />
                      </motion.div>
                    </div>
                  </button>

                  {/* Expandable sub-areas */}
                  <AnimatePresence>
                    {expandedId === area.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-4 pt-1 border-t border-border">
                          <p className="text-xs text-muted-foreground mb-2">Select a condition</p>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {area.subAreas.map((sub) => (
                              <motion.button
                                key={sub}
                                initial={{ opacity: 0, x: -8 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.2 }}
                                onClick={() => navigate('/kol-dashboard')}
                                className="text-left px-4 py-3 rounded-lg border border-border hover:border-primary/40 hover:bg-muted/50 text-sm font-medium text-card-foreground transition-all flex items-center justify-between group"
                              >
                                <span>{sub}</span>
                                <ChevronRight className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                              </motion.button>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TherapyArea;
