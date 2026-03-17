import { useState } from 'react';
import { User } from 'lucide-react';
import { ComposableMap, Geographies, Geography, Marker, ZoomableGroup } from 'react-simple-maps';
import { motion } from 'framer-motion';
import type { KOL } from '@/data/kolData';
import { archetypeLabels, sphereLabels } from '@/data/kolData';

const GEO_URL = 'https://cdn.jsdelivr.net/npm/us-atlas@3/states-10m.json';

interface Props {
  kols: KOL[];
  selectedKolId: string | null;
  onSelectKol: (id: string | null) => void;
}

const KOLDistribution = ({ kols, selectedKolId, onSelectKol }: Props) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [archetypeFilter, setArchetypeFilter] = useState<'' | 'early' | 'emerging' | 'expert'>('');
  const [sphereFilter, setSphereFilter] = useState<'' | 'global' | 'national' | 'regional'>('');

  const displayKols = (() => {
    let list = kols;
    if (archetypeFilter) list = list.filter(k => k.type === archetypeFilter);
    if (sphereFilter) list = list.filter(k => k.sphereOfInfluence === sphereFilter);
    return list;
  })();

  return (
    <div className="flex flex-1 min-h-0">
      {/* Map */}
      <div className="flex-1 p-4">
        {/* Archetype filter buttons + Sphere dropdown */}
        <div className="flex items-center gap-2 mb-3">
          {(['early', 'emerging', 'expert'] as const).map(v => (
            <button
              key={v}
              onClick={() => setArchetypeFilter(archetypeFilter === v ? '' : v)}
              className={`px-4 py-1.5 rounded text-xs font-medium border transition-all capitalize ${archetypeFilter === v ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-card-foreground border-border hover:border-primary/40'}`}
            >
              {archetypeLabels[v]}
            </button>
          ))}
          <div className="ml-auto relative">
            <select
              value={sphereFilter}
              onChange={e => setSphereFilter(e.target.value as any)}
              className="px-3 py-1.5 rounded border border-input bg-background text-xs font-medium focus:outline-none focus:ring-2 focus:ring-ring/30 appearance-none pr-7"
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
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="rounded-lg border border-border bg-card overflow-hidden h-[calc(100vh-290px)] relative"
        >
          <ComposableMap projection="geoAlbersUsa" className="w-full h-full">
            <ZoomableGroup>
              <Geographies geography={GEO_URL}>
                {({ geographies }) =>
                  geographies.map((geo) => (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      fill="hsl(210 25% 82%)"
                      stroke="hsl(210 30% 70%)"
                      strokeWidth={0.8}
                      style={{
                        default: { outline: 'none' },
                        hover: { fill: 'hsl(213 40% 72%)', outline: 'none', transition: 'all 0.2s' },
                        pressed: { outline: 'none' },
                      }}
                    />
                  ))
                }
              </Geographies>
              {displayKols.filter(kol => kol.stateCode !== 'PR').map(kol => {
                const isSelected = selectedKolId === kol.id;
                const isHovered = hoveredId === kol.id;
                return (
                  <Marker
                    key={kol.id}
                    coordinates={[kol.lng, kol.lat]}
                    onClick={() => onSelectKol(isSelected ? null : kol.id)}
                    onMouseEnter={() => setHoveredId(kol.id)}
                    onMouseLeave={() => setHoveredId(null)}
                  >
                    <circle
                      r={isSelected ? 8 : isHovered ? 6 : 4}
                      fill={kol.type === 'expert' ? 'hsl(213 85% 35%)' : kol.type === 'emerging' ? 'hsl(160 50% 45%)' : 'hsl(42 85% 55%)'}
                      stroke="white"
                      strokeWidth={isSelected ? 2.5 : 1.5}
                      style={{ cursor: 'pointer', transition: 'all 0.2s' }}
                    />
                    {(isSelected || isHovered) && (
                      <text
                        textAnchor="middle"
                        y={-12}
                        style={{ fontSize: 10, fontWeight: 600, fill: 'hsl(213 80% 20%)' }}
                      >
                        {kol.name}
                      </text>
                    )}
                  </Marker>
                );
              })}
            </ZoomableGroup>
          </ComposableMap>

          {/* Legend */}
          <div className="absolute bottom-4 left-4 flex gap-4 px-4 py-2.5 rounded-lg bg-card/90 border border-border backdrop-blur-sm z-10">
            <span className="flex items-center gap-1.5 text-xs font-medium"><span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: 'hsl(213 85% 35%)' }} /> Expert</span>
            <span className="flex items-center gap-1.5 text-xs font-medium"><span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: 'hsl(160 50% 45%)' }} /> Emerging</span>
            <span className="flex items-center gap-1.5 text-xs font-medium"><span className="w-3 h-3 rounded-full inline-block" style={{ backgroundColor: 'hsl(42 85% 55%)' }} /> Early</span>
          </div>
        </motion.div>
      </div>

      {/* KOL list */}
      <aside className="w-80 shrink-0 border-l border-border bg-card overflow-y-auto">
        <div className="p-4 border-b border-border kol-gradient-dark">
          <h3 className="font-bold text-primary-foreground text-sm">KOL List</h3>
        </div>
        <div className="divide-y divide-border">
          {displayKols.map(kol => (
            <button
              key={kol.id}
              onClick={() => onSelectKol(kol.id === selectedKolId ? null : kol.id)}
              className={`w-full text-left px-4 py-3 transition-colors ${selectedKolId === kol.id ? 'bg-primary/10' : 'hover:bg-muted/50'}`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden shrink-0">
                    <User className="w-4 h-4 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{kol.name}</p>
                    <p className="text-xs text-muted-foreground">{kol.city}, {kol.stateCode}</p>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-semibold shrink-0 ${kol.type === 'expert' ? 'bg-primary text-primary-foreground' : kol.type === 'emerging' ? 'bg-kol-emerald text-primary-foreground' : 'bg-kol-gold text-primary-foreground'}`}>
                  {archetypeLabels[kol.type]}
                </span>
              </div>
            </button>
          ))}
        </div>
      </aside>
    </div>
  );
};

export default KOLDistribution;
