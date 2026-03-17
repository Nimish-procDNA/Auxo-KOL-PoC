import { useState, useMemo, useRef, useEffect } from 'react';
import { Search, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { KOL } from '@/data/kolData';
import { archetypeLabels, sphereLabels } from '@/data/kolData';

interface Props {
  kols: KOL[];
}

const TYPE_COLORS: Record<string, string> = {
  expert: 'hsl(213,85%,35%)',
  emerging: 'hsl(160,50%,45%)',
  early: 'hsl(42,85%,55%)',
};



const KOLNetworkIndividual = ({ kols }: Props) => {
  const [search, setSearch] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [sphereFilter, setSphereFilter] = useState<'' | 'global' | 'national' | 'regional'>('');
  const [archetypeFilter, setArchetypeFilter] = useState<'' | 'early' | 'emerging' | 'expert'>('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [canvasSize, setCanvasSize] = useState({ w: 600, h: 400 });
  const [positions, setPositions] = useState<Record<string, { x: number; y: number }>>({});

  const filteredKols = useMemo(() => {
    let list = kols;
    if (search) list = list.filter(k => k.name.toLowerCase().includes(search.toLowerCase()));
    if (sphereFilter) list = list.filter(k => k.sphereOfInfluence === sphereFilter);
    if (archetypeFilter) list = list.filter(k => k.type === archetypeFilter);
    return list;
  }, [kols, search, sphereFilter, archetypeFilter]);

  const selectedKol = useMemo(() => kols.find(k => k.id === selectedId), [kols, selectedId]);

  const connectedKols = useMemo(() => {
    if (!selectedKol) return [];
    return kols.filter(k => selectedKol.connections.includes(k.id));
  }, [selectedKol, kols]);

  // Canvas sizing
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

  // Position nodes
  useEffect(() => {
    if (!selectedKol) { setPositions({}); return; }
    const pos: Record<string, { x: number; y: number }> = {};
    const cx = canvasSize.w / 2, cy = canvasSize.h / 2;
    pos[selectedKol.id] = { x: cx, y: cy };
    const conns = connectedKols;
    const radius = Math.min(cx, cy) - 50;
    conns.forEach((kol, i) => {
      const angle = (i / conns.length) * Math.PI * 2 - Math.PI / 2;
      pos[kol.id] = { x: cx + Math.cos(angle) * radius, y: cy + Math.sin(angle) * radius };
    });
    setPositions(pos);
  }, [selectedKol, connectedKols, canvasSize]);

  // Draw network
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !selectedKol) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = canvasSize.w * dpr;
    canvas.height = canvasSize.h * dpr;
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, canvasSize.w, canvasSize.h);

    const centerPos = positions[selectedKol.id];
    if (!centerPos) return;

    connectedKols.forEach(kol => {
      const pos = positions[kol.id];
      if (!pos) return;
      const gradient = ctx.createLinearGradient(centerPos.x, centerPos.y, pos.x, pos.y);
      gradient.addColorStop(0, 'hsla(213,60%,50%,0.5)');
      gradient.addColorStop(1, 'hsla(213,60%,50%,0.15)');
      ctx.beginPath();
      ctx.moveTo(centerPos.x, centerPos.y);
      ctx.lineTo(pos.x, pos.y);
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    connectedKols.forEach(kol => {
      const pos = positions[kol.id];
      if (!pos) return;
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, 8, 0, Math.PI * 2);
      ctx.fillStyle = TYPE_COLORS[kol.type];
      ctx.fill();
      ctx.strokeStyle = 'white';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = 'hsl(213,80%,20%)';
      ctx.font = '500 10px Inter, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(kol.name.replace('Dr. ', ''), pos.x, pos.y - 14);
    });

    ctx.beginPath();
    ctx.arc(centerPos.x, centerPos.y, 18, 0, Math.PI * 2);
    ctx.fillStyle = 'hsla(213,85%,35%,0.15)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(centerPos.x, centerPos.y, 13, 0, Math.PI * 2);
    ctx.fillStyle = TYPE_COLORS[selectedKol.type];
    ctx.fill();
    ctx.strokeStyle = 'hsl(213,80%,20%)';
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = 'hsl(213,80%,20%)';
    ctx.font = '700 11px Inter, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(selectedKol.name.replace('Dr. ', ''), centerPos.x, centerPos.y - 22);
  }, [positions, selectedKol, connectedKols, canvasSize]);

  // Canvas hover detection

  const totalConnections = selectedKol ? selectedKol.connections.length : 0;

  const handleCollaboratorClick = (name: string) => {
    const match = kols.find(k => k.name === name || k.name.includes(name.split(' ').pop() || ''));
    if (match) {
      setSelectedId(match.id);
    }
  };

  return (
    <div className="flex flex-1 min-h-0 flex-col" style={{ height: 'calc(100vh - 160px)' }}>
      <div className="flex flex-1 min-h-0">
        {/* Left sidebar */}
        <aside className="w-72 shrink-0 border-r border-border bg-card overflow-y-auto">
          <div className="p-4 border-b border-border kol-gradient-dark">
            <h3 className="font-bold text-primary-foreground text-sm">Select a KOL</h3>
          </div>
          <div className="p-4">
            <div className="relative mb-3">
              <Search className="absolute left-2.5 top-2.5 w-3.5 h-3.5 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search KOL..."
                className="w-full pl-8 pr-3 py-2 rounded border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/30"
              />
            </div>
          </div>
          <div className="divide-y divide-border">
            {filteredKols.map(kol => (
              <button
                key={kol.id}
                onClick={() => setSelectedId(kol.id === selectedId ? null : kol.id)}
                className={`w-full text-left px-4 py-2.5 transition-colors flex items-center gap-3 ${selectedId === kol.id ? 'bg-primary/10' : 'hover:bg-muted/50'}`}
              >
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-[10px] font-bold text-primary">{kol.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{kol.name}</p>
                  <p className="text-xs text-muted-foreground truncate">{kol.affiliation}</p>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-semibold shrink-0 ${kol.type === 'expert' ? 'bg-primary text-primary-foreground' : kol.type === 'emerging' ? 'bg-kol-emerald text-primary-foreground' : 'bg-kol-gold text-primary-foreground'}`}>
                  {archetypeLabels[kol.type]}
                </span>
              </button>
            ))}
          </div>
        </aside>

        {/* Center */}
        <div className="flex-1 flex flex-col min-w-0">
          {selectedKol ? (
            <div className="flex-1 flex flex-col p-4 gap-3">
              {/* Network Header Card */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-lg border border-primary/20 bg-secondary/50 overflow-hidden"
              >
                <div className="px-3 py-1.5 bg-primary/10 border-b border-primary/20">
                  <h3 className="text-xs font-bold text-primary tracking-wide uppercase">Network</h3>
                </div>
                <div className="p-3 flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/15 border-2 border-primary shrink-0 flex items-center justify-center">
                    <span className="text-xs font-bold text-primary">{selectedKol.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-sm text-foreground">{selectedKol.name}</h3>
                    <p className="text-xs text-muted-foreground">{selectedKol.affiliation} · <span className="font-semibold text-foreground">{totalConnections}</span> Connections</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 ml-auto">
                    <div className="text-right mr-1">
                      <span className="text-[9px] text-muted-foreground block">Network</span>
                    </div>
                    <div className="w-24 h-1.5 rounded-full bg-muted overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${Math.min(totalConnections * 15, 100)}%` }} transition={{ duration: 0.6 }} className="h-full rounded-full bg-primary" />
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Canvas + Data Source inside */}
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                className="rounded-lg border border-border bg-card overflow-hidden flex-1 relative flex flex-col"
                ref={containerRef}
              >
                <div className="flex-1 relative">
                  <canvas
                    ref={canvasRef}
                    className="w-full h-full cursor-pointer"
                    style={{ width: '100%', height: '100%' }}
                  />
                  {/* Legend */}
                  <div className="absolute bottom-4 right-4 flex gap-3 px-3 py-2 rounded bg-card/90 border border-border backdrop-blur-sm z-10">
                    <span className="flex items-center gap-1.5 text-xs"><span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: 'hsl(213,85%,35%)' }} /> Expert</span>
                    <span className="flex items-center gap-1.5 text-xs"><span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: 'hsl(160,50%,45%)' }} /> Emerging</span>
                    <span className="flex items-center gap-1.5 text-xs"><span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: 'hsl(42,85%,55%)' }} /> Early</span>
                  </div>
                  {/* Filter dropdowns on graph */}
                  <div className="absolute top-4 right-4 z-10 flex gap-2">
                    <div className="relative">
                      <select
                        value={sphereFilter}
                        onChange={e => setSphereFilter(e.target.value as any)}
                        className="px-3 py-1.5 rounded border border-input bg-card/90 backdrop-blur-sm text-xs font-medium focus:outline-none focus:ring-2 focus:ring-ring/30 appearance-none pr-7"
                      >
                        <option value="">All Spheres</option>
                        {(['global', 'national', 'regional'] as const).map(s => (
                          <option key={s} value={s}>{sphereLabels[s]}</option>
                        ))}
                      </select>
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg className="w-3.5 h-3.5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                      </div>
                    </div>
                    <div className="relative">
                      <select
                        value={archetypeFilter}
                        onChange={e => setArchetypeFilter(e.target.value as any)}
                        className="px-3 py-1.5 rounded border border-input bg-card/90 backdrop-blur-sm text-xs font-medium focus:outline-none focus:ring-2 focus:ring-ring/30 appearance-none pr-7"
                      >
                        <option value="">All Archetypes</option>
                        {(['early', 'emerging', 'expert'] as const).map(a => (
                          <option key={a} value={a}>{archetypeLabels[a]}</option>
                        ))}
                      </select>
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                        <svg className="w-3.5 h-3.5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-foreground">
              <div className="text-center">
                <Search className="w-12 h-12 mx-auto mb-3 text-muted-foreground/40" />
                <p className="text-lg font-medium">Select a KOL</p>
                <p className="text-sm mt-1">Choose a KOL from the list to view their network connections</p>
              </div>
            </div>
          )}
        </div>

        {/* Right sidebar - Top Collaborators */}
        <AnimatePresence>
          {selectedKol && (
            <motion.aside
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="w-72 shrink-0 border-l border-border bg-card overflow-y-auto"
            >
              <div className="p-4 border-b border-border kol-gradient-dark">
                <h3 className="font-bold text-primary-foreground text-sm">Top Collaborators</h3>
              </div>
              <div className="p-3">
                <div className="space-y-2">
                  {(selectedKol.collaborators || []).map((c, i) => {
                    const strength = Math.min(20 + Math.abs(c.name.charCodeAt(2) || 50) % 80, 100);
                    return (
                      <button
                        key={i}
                        onClick={() => handleCollaboratorClick(c.name)}
                        className="w-full flex items-center gap-2.5 p-2 rounded-lg border border-border hover:border-primary/30 hover:bg-muted/30 transition-all text-left"
                      >
                        <div className="w-7 h-7 rounded-full overflow-hidden shrink-0">
                          <img src={`https://randomuser.me/api/portraits/men/${Math.abs(c.name.charCodeAt(4) || 5) % 70}.jpg`} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-[11px] font-medium text-foreground truncate">{c.name}</p>
                          <p className="text-[10px] text-muted-foreground truncate">{c.affiliation}</p>
                        </div>
                        <div className="shrink-0 text-right">
                          <span className="text-[9px] text-muted-foreground block">Strength</span>
                          <div className="flex items-center gap-1">
                            <div className="w-10 h-1.5 rounded-full bg-muted overflow-hidden">
                              <div className="h-full rounded-full bg-primary" style={{ width: `${strength}%` }} />
                            </div>
                            <span className="text-[10px] font-semibold text-foreground w-5 text-right">{strength}</span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                  {(!selectedKol.collaborators || selectedKol.collaborators.length === 0) && (
                    <div className="py-8 text-center text-xs text-muted-foreground">No collaborator data available</div>
                  )}
                </div>
              </div>
            </motion.aside>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default KOLNetworkIndividual;
