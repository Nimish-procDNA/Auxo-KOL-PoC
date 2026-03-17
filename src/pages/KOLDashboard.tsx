import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Users, Lightbulb, Microscope, Handshake, Heart, Monitor, FlaskConical, BookOpen, User, Settings, HelpCircle, LogOut } from 'lucide-react';
import KOLListView from '@/components/kol/KOLListView';
import KOLDistribution from '@/components/kol/KOLDistribution';
import KOLCluster from '@/components/kol/KOLCluster';
import KOLNetworkIndividual from '@/components/kol/KOLNetworkIndividual';
import { kolData, categoryLabels, indications } from '@/data/kolData';
import auxoLogo from '@/assets/auxo-logo.png';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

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

const tabs = ['KOL', 'KOL Dist.', 'KOL Cluster', 'KOL Network'] as const;
type Tab = typeof tabs[number];

const KOLDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>('KOL');
  const [activeCategory, setActiveCategory] = useState('kol');
  const [filters, setFilters] = useState({ city: '', state: '', affiliation: '', specialty: '', archetype: '' as '' | 'early' | 'emerging' | 'expert', sphere: '' as '' | 'global' | 'national' | 'regional', indication: 'Acute Myeloid Leukemia' });
  const [selectedKolId, setSelectedKolId] = useState<string | null>(null);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    Object.keys(categoryLabels).forEach(key => {
      counts[key] = kolData.filter(k => k.category.includes(key)).length;
    });
    return counts;
  }, []);

  const categories = Object.entries(categoryLabels);

  const filteredKols = useMemo(() => {
    return kolData.filter(k => {
      if (!k.category.includes(activeCategory)) return false;
      if (filters.city && !k.city.toLowerCase().includes(filters.city.toLowerCase())) return false;
      if (filters.state && !k.state.toLowerCase().includes(filters.state.toLowerCase())) return false;
      if (filters.affiliation && !k.affiliation.toLowerCase().includes(filters.affiliation.toLowerCase())) return false;
      if (filters.specialty && !k.specialty.toLowerCase().includes(filters.specialty.toLowerCase())) return false;
      if (filters.archetype && k.type !== filters.archetype) return false;
      if (filters.sphere && k.sphereOfInfluence !== filters.sphere) return false;
      if (filters.indication && k.indication !== filters.indication) return false;
      return true;
    });
  }, [activeCategory, filters]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Nav Bar */}
      <header className="flex items-center justify-between px-6 h-14 kol-gradient-dark">
        <div className="flex items-center gap-6">
          <img src={auxoLogo} alt="AUXO" className="h-8" />
          <nav className="hidden md:flex items-center gap-1 ml-4">
            <button onClick={() => navigate('/')} className="px-4 py-2 text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">Home</button>
            <span className="px-4 py-2 text-sm text-primary-foreground font-semibold border-b-2 border-primary-foreground">KOL ID</span>
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="w-8 h-8 rounded-full bg-primary-foreground/15 flex items-center justify-center hover:bg-primary-foreground/25 transition-colors focus:outline-none">
                <span className="text-xs font-semibold text-primary-foreground">NS</span>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <div className="px-2 py-1.5">
                <p className="text-sm font-medium text-foreground">Nimish Shukla</p>
                <p className="text-xs text-muted-foreground">nimish@auxo.com</p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="gap-2 cursor-pointer"><User className="w-4 h-4" /> Profile</DropdownMenuItem>
              <DropdownMenuItem className="gap-2 cursor-pointer"><Settings className="w-4 h-4" /> Settings</DropdownMenuItem>
              <DropdownMenuItem className="gap-2 cursor-pointer"><HelpCircle className="w-4 h-4" /> Help & Support</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem className="gap-2 cursor-pointer text-destructive"><LogOut className="w-4 h-4" /> Log out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="px-6 py-2.5 bg-card border-b border-border">
        <div className="flex items-center gap-1.5 text-xs">
          <button onClick={() => navigate('/')} className="text-muted-foreground hover:text-foreground transition-colors">Home</button>
          <ChevronRight className="w-3 h-3 text-muted-foreground" />
          <button onClick={() => navigate('/therapy-area')} className="text-muted-foreground hover:text-foreground transition-colors">Therapy Areas</button>
          <ChevronRight className="w-3 h-3 text-muted-foreground" />
          <span className="text-primary font-medium">Acute Myeloid Leukemia (7K HCPs)</span>
        </div>
      </div>

      {/* Tab bar */}
      <div className="px-6 pt-3 pb-0 bg-card border-b border-border">
        <div className="flex gap-0">
          {tabs.map(t => (
            <button
              key={t}
              onClick={() => setActiveTab(t)}
              className={`px-5 py-2.5 text-sm font-medium transition-all border-b-2 ${activeTab === t ? 'text-primary border-primary' : 'text-muted-foreground border-transparent hover:text-foreground'}`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Category cards - shown for KOL and KOL Dist */}
      {(activeTab === 'KOL' || activeTab === 'KOL Dist.') && (
        <div className="px-6 py-3 bg-card border-b border-border">
          <div className="flex flex-wrap gap-2">
            {categories.map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`px-4 py-1.5 rounded text-sm font-medium border transition-all flex items-center gap-1.5 ${activeCategory === key ? 'bg-primary text-primary-foreground border-primary' : 'bg-card text-card-foreground border-border hover:border-primary/40'}`}
              >
                {categoryIcons[key]}
                {label}
                <span className={`ml-1 text-[10px] font-bold ${activeCategory === key ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>({categoryCounts[key] || 0})</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Content */}
      <div className="flex-1">
        {activeTab === 'KOL' && (
          <KOLListView
            kols={filteredKols}
            filters={filters}
            onFiltersChange={setFilters}
            selectedKolId={selectedKolId}
            onSelectKol={setSelectedKolId}
          />
        )}
        {activeTab === 'KOL Dist.' && (
          <KOLDistribution
            kols={filteredKols}
            selectedKolId={selectedKolId}
            onSelectKol={setSelectedKolId}
          />
        )}
        {activeTab === 'KOL Cluster' && (
          <KOLCluster kols={kolData} />
        )}
        {activeTab === 'KOL Network' && (
          <KOLNetworkIndividual kols={kolData} />
        )}
      </div>
    </div>
  );
};

export default KOLDashboard;
