import { useState, useMemo, useRef, useEffect } from 'react';
import { User } from 'lucide-react';
import { motion } from 'framer-motion';
import type { KOL } from '@/data/kolData';
import { archetypeLabels } from '@/data/kolData';

interface Props {
  kols: KOL[];
}

const TYPE_COLORS: Record<string, string> = {
  expert: 'hsl(213,85%,35%)',
  emerging: 'hsl(160,50%,45%)',
  early: 'hsl(42,85%,55%)',
};

const DATA_SOURCES = ['Education', 'Publication', 'Affiliation', 'Association', 'Guidelines', 'Patient Referrals', 'Clinical Trials'] as const;

const KOLCluster = ({ kols }: Props) => {
  const [dataSources, setDataSources] = useState<Set<string>>(new Set(DATA_SOURCES));
  const [archetypeFilter, setArchetypeFilter] = useState<'' | 'early' | 'emerging' | 'expert'>('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [canvasSize, setCanvasSize] = useState({ w: 700, h: 500 });
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>({});

  useEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        setCanvasSize({ w: Math.floor(rect.width), h: Math.floor(rect.height) });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  const displayedKols = useMemo(() => {
    let result = kols;
    if (archetypeFilter) result = result.filter(k => k.type === archetypeFilter);
    return result;
  }, [kols, archetypeFilter]);

  useEffect(() => {
    const pos: Record<string, { x: number; y: number }> = {};
    const cx = canvasSize.w / 2, cy = canvasSize.h / 2;
    const maxR = Math.min(cx, cy) - 40;
    displayedKols.forEach((kol, i) => {
      const angle = (i / displayedKols.length) * Math.PI * 2;
      const r = 60 + Math.random() * (maxR - 60);
      pos[kol.id] = { x: cx + Math.cos(angle) * r, y: cy + Math.sin(angle) * r };
    });
    setPositions(pos);
  }, [displayedKols, canvasSize]);

  const highlightedIds = useMemo(() => {
    if (!selectedId) return new Set<string>();
    const kol = displayedKols.find(k => k.id === selectedId);
    if (!kol) return new Set<string>();
    return new Set([selectedId, ...kol.connections]);
  }, [selectedId, displayedKols]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || Object.keys(positions).length === 0) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvasSize.w * dpr;
    canvas.height = canvasSize.h * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, canvasSize.w, canvasSize.h);

    // Draw connections
    displayedKols.forEach(kol => {
      const from = positions[kol.id];
      if (!from) return;
      kol.connections.forEach(cId => {
        const to = positions[cId];
        if (!to) return;
        const isHighlighted = highlightedIds.size === 0 || (highlightedIds.has(kol.id) && highlightedIds.has(cId));
        ctx.beginPath();
        ctx.moveTo(from.x, from.y);
        ctx.lineTo(to.x, to.y);
        ctx.strokeStyle = isHighlighted ? 'hsla(213,50%,50%,0.4)' : 'hsla(210,10%,80%,0.2)';
        ctx.lineWidth = isHighlighted ? 2 : 0.5;
        ctx.stroke();
      });
    });

    // Draw nodes with glow effect
    displayedKols.forEach(kol => {
      const pos = positions[kol.id];
      if (!pos) return;
      const isHighlighted = highlightedIds.size === 0 || highlightedIds.has(kol.id);
      const isSelected = kol.id === selectedId;
      const r = isSelected ? 12 : kol.type === 'expert' ? 8 : kol.type === 'emerging' ? 6 : 4.5;

      if (isSelected) {
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, r + 6, 0, Math.PI * 2);
        ctx.fillStyle = TYPE_COLORS[kol.type].replace(')', ', 0.15)').replace('hsl', 'hsla');
        ctx.fill();
      }

      ctx.beginPath();
      ctx.arc(pos.x, pos.y, r, 0, Math.PI * 2);
      ctx.fillStyle = isHighlighted ? TYPE_COLORS[kol.type] : 'hsla(210,10%,80%,0.5)';
      ctx.fill();
      ctx.strokeStyle = isSelected ? 'hsl(213,80%,20%)' : 'white';
      ctx.lineWidth = isSelected ? 2.5 : 1;
      ctx.stroke();

      if (isSelected || (isHighlighted && highlightedIds.size > 0)) {
        ctx.fillStyle = 'hsl(213,80%,20%)';
        ctx.font = '600 10px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(kol.name.replace('Dr. ', ''), pos.x, pos.y - r - 6);
      }
    });
  }, [positions, displayedKols, highlightedIds, selectedId, canvasSize]);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX - rect.left) * (canvasSize.w / rect.width);
    const y = (e.clientY - rect.top) * (canvasSize.h / rect.height);
    const clicked = displayedKols.find(kol => {
      const pos = positions[kol.id];
      if (!pos) return false;
      const dx = pos.x - x, dy = pos.y - y;
      return Math.sqrt(dx * dx + dy * dy) < 15;
    });
    setSelectedId(clicked ? (clicked.id === selectedId ? null : clicked.id) : null);
  };

  const toggleDataSource = (ds: string) => {
    setDataSources(prev => {
      const next = new Set(prev);
      if (next.has(ds)) next.delete(ds); else next.add(ds);
      return next;
    });
  };

  return (
    <div className="flex flex-1 min-h-0" style={{ height: 'calc(100vh - 160px)' }}>
      {/* Left sidebar - Filters only */}
      <aside className="w-60 shrink-0 border-r border-border bg-card overflow-y-auto">
        <div className="p-5 space-y-5">
          <div>
            <h3 className="font-semibold text-sm text-primary mb-3">Filter by Data Source</h3>
            <div className="space-y-2">
              {DATA_SOURCES.map(ds => (
                <label key={ds} className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={dataSources.has(ds)} onChange={() => toggleDataSource(ds)} className="w-3.5 h-3.5 rounded border-input text-primary focus:ring-ring/30" />
                  <span className="text-sm text-foreground">{ds}</span>
                </label>
              ))}
            </div>
          </div>
          <div className="border-t border-border pt-4">
            <h3 className="font-semibold text-sm text-primary mb-3">KOL Archetype</h3>
            <div className="flex gap-2">
              {(['early', 'emerging', 'expert'] as const).map(v => (
                <button key={v} onClick={() => setArchetypeFilter(archetypeFilter === v ? '' : v)} className={`flex-1 py-1.5 rounded text-xs font-medium border transition-all capitalize ${archetypeFilter === v ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-card-foreground border-border hover:border-primary/40'}`}>
                  {v}
                </button>
              ))}
            </div>
          </div>
          <div className="border-t border-border pt-4">
            <button
              onClick={() => { setArchetypeFilter(''); setDataSources(new Set(DATA_SOURCES)); }}
              className="w-full py-2 rounded border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              Reset
            </button>
          </div>
        </div>
      </aside>

      {/* Center - Network Canvas */}
      <div className="flex-1 flex flex-col min-w-0 p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="rounded-lg border border-border bg-card overflow-hidden flex-1 relative"
          ref={containerRef}
        >
          <div className="absolute top-4 left-4 z-10 px-3 py-1.5 rounded bg-card/90 border border-border text-xs font-semibold text-primary backdrop-blur-sm">
            Top {displayedKols.length} KOL Cluster
          </div>
          <canvas ref={canvasRef} onClick={handleCanvasClick} className="cursor-pointer w-full h-full" style={{ width: '100%', height: '100%' }} />
          <div className="absolute bottom-4 right-4 flex gap-3 px-3 py-2 rounded bg-card/90 border border-border backdrop-blur-sm z-10">
            <span className="flex items-center gap-1.5 text-xs"><span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: 'hsl(213,85%,35%)' }} /> Expert</span>
            <span className="flex items-center gap-1.5 text-xs"><span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: 'hsl(160,50%,45%)' }} /> Emerging</span>
            <span className="flex items-center gap-1.5 text-xs"><span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: 'hsl(42,85%,55%)' }} /> Early</span>
          </div>
        </motion.div>
      </div>

      {/* Right sidebar - KOL List (no state grouping) */}
      <aside className="w-72 shrink-0 border-l border-border bg-card overflow-y-auto">
        <div className="p-4 border-b border-border kol-gradient-dark">
          <h3 className="font-bold text-primary-foreground text-sm">KOL List</h3>
        </div>
        <div className="divide-y divide-border">
          {displayedKols.map(kol => (
            <button
              key={kol.id}
              onClick={() => setSelectedId(kol.id === selectedId ? null : kol.id)}
              className={`w-full text-left px-4 py-2.5 transition-colors flex items-center gap-3 ${selectedId === kol.id ? 'bg-primary/10' : 'hover:bg-muted/50'}`}
            >
              <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0 overflow-hidden">
                <User className="w-4 h-4 text-muted-foreground" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground truncate">{kol.name}</p>
                <p className="text-xs text-muted-foreground">{kol.city}, {kol.stateCode}</p>
              </div>
              <span className={`px-2 py-0.5 rounded text-[10px] font-semibold shrink-0 ${kol.type === 'expert' ? 'bg-primary text-primary-foreground' : kol.type === 'emerging' ? 'bg-kol-emerald text-primary-foreground' : 'bg-kol-gold text-primary-foreground'}`}>
                {archetypeLabels[kol.type]}
              </span>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
};

export default KOLCluster;
