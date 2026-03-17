import { useState, useMemo } from 'react';
import { Search, Download, Info } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import type { KOL } from '@/data/kolData';
import { archetypeLabels, sphereLabels, indications, categoryLabels } from '@/data/kolData';
import { Users, Lightbulb, Microscope, Handshake, Heart, Monitor, FlaskConical, BookOpen } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface Props {
  kols: KOL[];
  filters: { city: string; state: string; affiliation: string; specialty: string; archetype: '' | 'early' | 'emerging' | 'expert'; sphere: '' | 'global' | 'national' | 'regional'; indication: string };
  onFiltersChange: (f: Props['filters']) => void;
  selectedKolId: string | null;
  onSelectKol: (id: string | null) => void;
}

const categoryIcons: Record<string, React.ReactNode> = {
  kol: <Users className="w-3.5 h-3.5" />,
  thought_leader: <Lightbulb className="w-3.5 h-3.5" />,
  scientific: <Microscope className="w-3.5 h-3.5" />,
  industry_engaged: <Handshake className="w-3.5 h-3.5" />,
  patient_advocate: <Heart className="w-3.5 h-3.5" />,
  digital_opinion_leader: <Monitor className="w-3.5 h-3.5" />,
  clinical_research: <FlaskConical className="w-3.5 h-3.5" />,
  guideline_authority: <BookOpen className="w-3.5 h-3.5" />,
};

const KOLListView = ({ kols, filters, onFiltersChange, selectedKolId, onSelectKol }: Props) => {
  const update = (key: keyof typeof filters, value: string) => onFiltersChange({ ...filters, [key]: value });
  const [scientificFocus, setScientificFocus] = useState(30);
  const [industryPartnership, setIndustryPartnership] = useState(20);
  const [digitalInfluence, setDigitalInfluence] = useState(25);
  const [thoughtLeadership, setThoughtLeadership] = useState(25);

  return (
    <div className="flex flex-1 min-h-0">
      {/* Sidebar filters */}
      <aside className="w-72 shrink-0 border-r border-border bg-card overflow-y-auto">
        <div className="p-5 border-b border-border">
          <div className="flex items-center justify-between mb-1">
            <h2 className="font-bold text-base text-foreground">Advanced Filters</h2>
            <button
              onClick={() => onFiltersChange({ city: '', state: '', affiliation: '', specialty: '', archetype: '', sphere: '', indication: filters.indication })}
              className="text-xs text-primary font-medium hover:underline"
            >
              Clear All
            </button>
          </div>
        </div>

        <div className="p-5 space-y-5">
          {/* Indication */}
          <div>
            <h3 className="font-semibold text-sm text-primary mb-3">Indication</h3>
            <div className="relative">
              <select
                value={filters.indication}
                onChange={e => update('indication', e.target.value)}
                className="w-full px-3 py-2 rounded border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 appearance-none"
              >
                {indications.map(ind => (
                  <option key={ind} value={ind}>{ind}</option>
                ))}
              </select>
              <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
              </div>
            </div>
          </div>

          {/* KOL Archetype */}
          <div className="border-t border-border pt-4">
            <h3 className="font-semibold text-sm text-primary mb-3">KOL Archetype</h3>
            <div className="flex gap-2">
              {(['early', 'emerging', 'expert'] as const).map(v => (
                <button
                  key={v}
                  onClick={() => update('archetype', filters.archetype === v ? '' : v)}
                  className={`flex-1 py-1.5 rounded text-xs font-medium border transition-all capitalize ${filters.archetype === v ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-card-foreground border-border hover:border-primary/40'}`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Sphere of Influence */}
          <div className="border-t border-border pt-4">
            <h3 className="font-semibold text-sm text-primary mb-3">Sphere of Influence</h3>
            <div className="flex gap-2">
              {(['global', 'national', 'regional'] as const).map(v => (
                <button
                  key={v}
                  onClick={() => update('sphere', filters.sphere === v ? '' : v)}
                  className={`flex-1 py-1.5 rounded text-xs font-medium border transition-all capitalize ${filters.sphere === v ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-card-foreground border-border hover:border-primary/40'}`}
                >
                  {v}
                </button>
              ))}
            </div>
          </div>

          {/* Slider filters */}
          <div className="border-t border-border pt-4 space-y-4">
            <TooltipProvider>
              {[
                { label: 'Scientific Focus', value: scientificFocus, set: setScientificFocus, icon: <Microscope className="w-3.5 h-3.5" />, tip: 'Leaders in scientific research and publications' },
                { label: 'Industry Partnership', value: industryPartnership, set: setIndustryPartnership, icon: <Handshake className="w-3.5 h-3.5" />, tip: 'KOLs with strong industry partnerships' },
                { label: 'Digital Influence', value: digitalInfluence, set: setDigitalInfluence, icon: <Monitor className="w-3.5 h-3.5" />, tip: 'KOLs with significant digital influence' },
                { label: 'Thought Leadership', value: thoughtLeadership, set: setThoughtLeadership, icon: <Lightbulb className="w-3.5 h-3.5" />, tip: 'Recognized thought leaders in the field' },
              ].map(({ label, value, set, icon, tip }) => (
                <div key={label}>
                  <div className="flex items-center gap-1.5 mb-2">
                    {icon}
                    <h3 className="font-semibold text-sm text-foreground">{label} {value}</h3>
                    <Tooltip>
                      <TooltipTrigger><Info className="w-3.5 h-3.5 text-muted-foreground" /></TooltipTrigger>
                      <TooltipContent><p className="text-xs">{tip}</p></TooltipContent>
                    </Tooltip>
                  </div>
                  <Slider value={[value]} onValueChange={v => set(v[0])} max={100} step={20} className="w-full" />
                  <div className="flex justify-between text-[10px] text-muted-foreground mt-1">
                    <span>0</span><span>20</span><span>40</span><span>60</span><span>80</span><span>100</span>
                  </div>
                </div>
              ))}
            </TooltipProvider>
          </div>

          {/* Demographics */}
          <div className="border-t border-border pt-4">
            <h3 className="font-semibold text-sm text-primary mb-3">Demographics</h3>
            {(['state', 'city', 'specialty', 'affiliation'] as const).map(key => (
              <div key={key} className="mb-3">
                <label className="text-xs font-medium text-foreground mb-1 block capitalize">{key}</label>
                <div className="relative">
                  <select
                    value={filters[key]}
                    onChange={e => update(key, e.target.value)}
                    className="w-full px-3 py-2 rounded border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring/30 appearance-none"
                  >
                    <option value="">Select</option>
                    {[...new Set(kols.map(k => k[key]))].sort().map(v => (
                      <option key={v} value={v}>{v}</option>
                    ))}
                  </select>
                  <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-4 h-4 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-4 flex gap-2">
            <button
              onClick={() => onFiltersChange({ city: '', state: '', affiliation: '', specialty: '', archetype: '', sphere: '', indication: filters.indication })}
              className="flex-1 py-2 rounded border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              Reset
            </button>
            <button className="flex-1 py-2 rounded bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
              Apply
            </button>
          </div>
        </div>
      </aside>

      {/* KOL Cards List */}
      <div className="flex-1 p-5 overflow-auto">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-bold text-foreground">KOLs ({kols.length})</h2>
          <button className="p-2 rounded border border-border hover:bg-muted transition-colors">
            <Download className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        <div className="space-y-3">
          {kols.map((kol) => (
            <div
              key={kol.id}
              onClick={() => onSelectKol(kol.id === selectedKolId ? null : kol.id)}
              className={`rounded-lg border bg-card cursor-pointer transition-all ${selectedKolId === kol.id ? 'border-primary shadow-sm' : 'border-border hover:border-primary/30'}`}
            >
              <div className="px-5 py-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-xs font-bold text-primary">{kol.name.split(' ').map(n => n[0]).join('').slice(0, 2)}</span>
                </div>
                <div className="w-[150px] shrink-0">
                  <h3 className="font-bold text-sm text-foreground truncate">{kol.name}</h3>
                  <p className="text-[11px] text-muted-foreground">NPI: {kol.npi || '—'}</p>
                  <p className="text-[11px] text-muted-foreground">{kol.city}, {kol.stateCode}</p>
                </div>
                <div className="w-[110px] shrink-0">
                  <span className="text-[10px] text-muted-foreground">Speciality</span>
                  <p className="text-xs font-medium text-primary truncate">{kol.specialty}</p>
                </div>
                <div className="w-[150px] shrink-0">
                  <span className="text-[10px] text-muted-foreground">Affiliation</span>
                  <p className="text-xs font-medium text-primary truncate">{kol.affiliation}</p>
                </div>
                <div className="w-[120px] shrink-0">
                  <span className="text-[10px] text-muted-foreground">Persona</span>
                  <p className="text-xs text-foreground">{kol.persona || '—'}</p>
                </div>
                <div className="ml-auto flex items-center gap-2 shrink-0">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${kol.type === 'expert' ? 'bg-primary text-primary-foreground' : kol.type === 'emerging' ? 'bg-kol-emerald text-primary-foreground' : 'bg-kol-gold text-primary-foreground'}`}>
                    {archetypeLabels[kol.type]}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${kol.sphereOfInfluence === 'global' ? 'bg-primary/15 text-primary' : kol.sphereOfInfluence === 'national' ? 'bg-accent text-accent-foreground' : 'bg-muted text-muted-foreground'}`}>
                    {sphereLabels[kol.sphereOfInfluence]}
                  </span>
                </div>
              </div>
              <div className="border-t border-border px-5 py-2">
                <span className="text-[11px] text-muted-foreground"><strong className="text-foreground">Expertise:</strong> {kol.indication}</span>
              </div>
            </div>
          ))}
          {kols.length === 0 && (
            <div className="p-12 text-center text-muted-foreground">No KOLs match your current filters.</div>
          )}
        </div>

        {/* Pagination */}
        <div className="mt-4 flex items-center justify-between text-sm text-muted-foreground border-t border-border pt-4">
          <div className="flex items-center gap-2">
            <span>Entries per page</span>
            <select className="px-2 py-1 rounded border border-input bg-background text-sm">
              <option>10</option>
              <option>20</option>
              <option>50</option>
            </select>
            <span>Showing {kols.length} / {kols.length}</span>
          </div>
          <div className="flex items-center gap-1">
            <button className="px-3 py-1 rounded text-muted-foreground hover:bg-muted">First</button>
            <button className="px-3 py-1 rounded text-muted-foreground hover:bg-muted">Prev</button>
            <button className="px-3 py-1 rounded bg-primary text-primary-foreground font-medium">1</button>
            <button className="px-3 py-1 rounded text-muted-foreground hover:bg-muted">Next</button>
            <button className="px-3 py-1 rounded text-muted-foreground hover:bg-muted">Last</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KOLListView;
