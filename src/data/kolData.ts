export interface KOL {
  id: string;
  name: string;
  specialty: string;
  affiliation: string;
  city: string;
  state: string;
  stateCode: string;
  type: 'early' | 'emerging' | 'expert';
  sphereOfInfluence: 'global' | 'national' | 'regional';
  indication: string;
  category: string[];
  publications: number;
  hIndex: number;
  trials: number;
  lat: number;
  lng: number;
  connections: string[];
  npi?: string;
  persona?: string;
  collaborators?: Collaborator[];
  yearsOfExperience?: number;
  priority?: string;
}

export interface Collaborator {
  name: string;
  affiliation: string;
  type: 'Co-authorship' | 'Clinical Trials' | 'Congress Co-speaker' | 'Advisory Board' | 'Publication' | 'Affiliation' | 'Association' | 'Guidelines' | 'Education';
}

function titleCaseCity(city: string): string {
  return city.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ');
}

export const indications = [
  'Acute Myeloid Leukemia',
  'Chronic Lymphocytic Leukemia',
  'Non-Hodgkin Lymphoma',
  'Multiple Myeloma',
  'Myelodysplastic Syndromes',
] as const;

// City coordinate lookup for approximate lat/lng
const cityCoords: Record<string, [number, number]> = {
  'Rochester,MN': [44.02, -92.47], 'Durham,NC': [35.99, -78.9], 'Houston,TX': [29.76, -95.37],
  'Tampa,FL': [27.95, -82.46], 'Royal Oak,MI': [42.49, -83.14], 'Duarte,CA': [34.14, -117.97],
  'Gilbert,AZ': [33.35, -111.79], 'Norfolk,VA': [36.85, -76.29], 'Brockton,MA': [42.08, -71.02],
  'Bronx,NY': [40.84, -73.87], 'MENASHA,WI': [44.21, -88.45], 'ORANGE,CA': [33.79, -117.85],
  'LOS ANGELES,CA': [34.05, -118.24], 'Crown Point,IN': [41.42, -87.37],
  'Philadelphia,PA': [39.95, -75.17], 'EDISON,NJ': [40.52, -74.41],
  'PHILADELPHIA,PA': [39.95, -75.17], 'CHEYENNE,WY': [41.14, -104.82],
  'Columbus,OH': [39.96, -83.0], 'Minneapolis,MN': [44.98, -93.27],
  'Loma Linda,CA': [34.05, -117.26], 'New Haven,CT': [41.31, -72.93],
  'Kirkland,WA': [47.68, -122.21], 'ALBANY,NY': [42.65, -73.75],
  'SAYRE,PA': [41.98, -76.52], 'AUSTIN,TX': [30.27, -97.74],
  'Sacramento,CA': [38.58, -121.49], 'New York,NY': [40.71, -74.01],
  'SHOREVIEW,MN': [45.08, -93.15], 'Fort Worth,TX': [32.76, -97.33],
  'Jacksonville,FL': [30.33, -81.66], 'SAN FRANCISCO,CA': [37.77, -122.42],
  'Seattle,WA': [47.61, -122.33], 'Dallas,TX': [32.78, -96.8],
  'Winston Salem,NC': [36.1, -80.24], 'Milwaukee,WI': [43.04, -87.91],
  'Lansdowne,VA': [38.92, -77.44], 'TARRYTOWN,NY': [41.08, -73.86],
  'Port Jefferson,NY': [40.95, -73.07], 'Detroit,MI': [42.33, -83.05],
  'Chattanooga,TN': [35.05, -85.31], 'BEVERLY,MA': [42.56, -70.88],
  'Pittsburgh,PA': [40.44, -79.99], 'BROOKLYN,NY': [40.65, -73.95],
  'SAINT LOUIS,MO': [38.63, -90.2], 'Saint Louis,MO': [38.63, -90.2],
  'San Francisco,CA': [37.77, -122.42], 'Cleveland,OH': [41.5, -81.69],
  'FLUSHING,NY': [40.76, -73.83], 'Naperville,IL': [41.79, -88.15],
  'CLEVELAND,OH': [41.5, -81.69], 'Rockville,MD': [39.08, -77.15],
  'Summit,WI': [43.0, -88.4], 'Newburgh,NY': [41.5, -74.01],
  'Nashville,TN': [36.16, -86.78], 'Atlanta,GA': [33.75, -84.39],
  'Kansas City,MO': [39.1, -94.58], 'Kansas City,KS': [39.11, -94.63],
  'Baltimore,MD': [39.29, -76.61], 'Miami,FL': [25.76, -80.19],
  'Poughkeepsie,NY': [41.7, -73.93], 'Charlotte,NC': [35.23, -80.84],
  'PITTSBURGH,PA': [40.44, -79.99], 'Scottsdale,AZ': [33.49, -111.93],
  'Boston,MA': [42.36, -71.06], 'Milford,MA': [42.14, -71.52],
  'Columbia,SC': [34.0, -81.04], 'Farmington,CT': [41.72, -72.83],
  'Gainesville,FL': [29.65, -82.32], 'Orange,CA': [33.79, -117.85],
  'Fairfax,VA': [38.85, -77.31], 'PHOENIX,AZ': [33.45, -112.07],
  'Chicago,IL': [41.88, -87.63], 'Denver,CO': [39.74, -104.99],
  'SYRACUSE,NY': [43.05, -76.15], 'Hershey,PA': [40.29, -76.65],
  'Chapel Hill,NC': [35.91, -79.05], 'Ann Arbor,MI': [42.28, -83.74],
  'Washington,DC': [38.9, -77.04], 'Los Angeles,CA': [34.05, -118.24],
  'Brunswick,ME': [43.91, -69.97], 'Hackensack,NJ': [40.89, -74.04],
  'Bethesda,MD': [38.98, -77.09], 'ROCKFORD,IL': [42.27, -89.09],
  'CHICAGO,IL': [41.88, -87.63], 'Buffalo,NY': [42.89, -78.88],
  'Richmond,VA': [37.54, -77.44], 'Burr Ridge,IL': [41.75, -87.92],
  'San Juan,PR': [18.47, -66.11], 'Muncie,IN': [40.19, -85.39],
  'Shiloh,IL': [38.56, -89.9], 'Madison,WI': [43.07, -89.4],
  'BOSTON,MA': [42.36, -71.06], 'Stanford,CA': [37.43, -122.17],
  'Cherry Hill,NJ': [39.93, -75.03], 'Newark,NJ': [40.74, -74.17],
  'Derby,CT': [41.32, -73.09], 'Canton,OH': [40.8, -81.38],
  'New Brunswick,NJ': [40.49, -74.45], 'BRECKSVILLE,OH': [41.32, -81.63],
  'Phoenix,AZ': [33.45, -112.07], 'Jackson,MS': [32.3, -90.18],
  'Wichita,KS': [37.69, -97.34], 'West Hills,CA': [34.2, -118.64],
  'Memphis,TN': [35.15, -90.05], 'Lewiston,ME': [44.1, -70.21],
  'MILFORD,MA': [42.14, -71.52], 'GAITHERSBURG,MD': [39.14, -77.2],
  'Carlsbad,CA': [33.16, -117.35], 'Wheeling,WV': [40.06, -80.72],
  'COLUMBIA,MD': [39.2, -76.86], 'Brooklyn,NY': [40.65, -73.95],
  'GLEN OAKS,NY': [40.75, -73.71], 'ALLENTOWN,PA': [40.6, -75.49],
  'SEATTLE,WA': [47.61, -122.33], 'Stony Brook,NY': [40.93, -73.14],
  'SAN DIEGO,CA': [32.72, -117.16], 'CARBONDALE,IL': [37.73, -89.22],
  'Centreville,VA': [38.84, -77.43], 'Moreno Valley,CA': [33.94, -117.23],
};

function getCoords(city: string, stateCode: string): [number, number] {
  const key = `${city},${stateCode}`;
  if (cityCoords[key]) return cityCoords[key];
  // Fallback: center of US
  return [39.83, -98.58];
}

function toStateCode(state: string): string {
  const map: Record<string, string> = {
    'Alabama': 'AL', 'Alaska': 'AK', 'Arizona': 'AZ', 'Arkansas': 'AR', 'California': 'CA',
    'Colorado': 'CO', 'Connecticut': 'CT', 'Delaware': 'DE', 'Florida': 'FL', 'Georgia': 'GA',
    'Hawaii': 'HI', 'Idaho': 'ID', 'Illinois': 'IL', 'Indiana': 'IN', 'Iowa': 'IA',
    'Kansas': 'KS', 'Kentucky': 'KY', 'Louisiana': 'LA', 'Maine': 'ME', 'Maryland': 'MD',
    'Massachusetts': 'MA', 'Michigan': 'MI', 'Minnesota': 'MN', 'Mississippi': 'MS',
    'Missouri': 'MO', 'Montana': 'MT', 'Nebraska': 'NE', 'Nevada': 'NV', 'New Hampshire': 'NH',
    'New Jersey': 'NJ', 'New Mexico': 'NM', 'New York': 'NY', 'North Carolina': 'NC',
    'North Dakota': 'ND', 'Ohio': 'OH', 'Oklahoma': 'OK', 'Oregon': 'OR', 'Pennsylvania': 'PA',
    'Puerto Rico': 'PR', 'Rhode Island': 'RI', 'South Carolina': 'SC', 'South Dakota': 'SD',
    'Tennessee': 'TN', 'Texas': 'TX', 'Utah': 'UT', 'Vermont': 'VT', 'Virginia': 'VA',
    'Washington': 'WA', 'West Virginia': 'WV', 'Wisconsin': 'WI', 'Wyoming': 'WY',
    'District Of Columbia': 'DC',
  };
  if (state.length <= 2) return state.toUpperCase();
  return map[state] || state;
}

// Original 35 KOLs from Page 1 (with full scoring data)
const page1Kols: KOL[] = [
  { id: 'k1', name: 'Shaji Kunnathu Kumar', specialty: 'Medical Oncology', affiliation: 'Mayo Clinic', city: 'Rochester', state: 'Minnesota', stateCode: 'MN', type: 'expert', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'patient_advocate', 'scientific', 'digital_opinion_leader', 'clinical_research'], publications: 58, hIndex: 19, trials: 7, lat: 44.02, lng: -92.47, connections: ['k2'], npi: '1568434090', persona: 'Patient-Centric Advocate', yearsOfExperience: 31, priority: 'Priority 2', collaborators: [
    { name: 'Jie Wang', affiliation: 'Duke Health', type: 'Co-authorship' }
  ] },
  { id: 'k2', name: 'Jie Wang', specialty: 'Medical Oncology', affiliation: 'Duke Health', city: 'Durham', state: 'North Carolina', stateCode: 'NC', type: 'emerging', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'thought_leader', 'scientific'], publications: 30, hIndex: 7, trials: 3, lat: 35.99, lng: -78.9, connections: ['k1', 'k3'], npi: '1215257183', persona: 'Practicing Evidence Advocate', yearsOfExperience: 14, priority: 'Priority 2', collaborators: [
    { name: 'Shaji Kunnathu Kumar', affiliation: 'Mayo Clinic', type: 'Co-authorship' },
    { name: 'Naveen Pemmaraju', affiliation: 'University Of Texas M D Anderson Cancer Center', type: 'Clinical Trials' }
  ] },
  { id: 'k3', name: 'Naveen Pemmaraju', specialty: 'Medical Oncology', affiliation: 'University Of Texas M D Anderson Cancer Center', city: 'Houston', state: 'Texas', stateCode: 'TX', type: 'early', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'thought_leader', 'scientific', 'industry_engaged', 'digital_opinion_leader', 'clinical_research'], publications: 180, hIndex: 17, trials: 23, lat: 29.76, lng: -95.37, connections: ['k4', 'k5', 'k6', 'k7', 'k15', 'k27', 'k29'], npi: '1578618161', persona: 'Disease Awareness Driver', yearsOfExperience: 0, priority: 'Priority 2', collaborators: [
    { name: 'Guillermo Garcia-Manero', affiliation: 'MD Anderson Cancer Center', type: 'Co-authorship' },
    { name: 'Hagop Meguerditch Kantarjian', affiliation: 'MD Anderson Cancer Center', type: 'Clinical Trials' },
    { name: 'Naval Gustad Daver', affiliation: 'MD Anderson Cancer Center', type: 'Congress Co-speaker' },
    { name: 'Nicholas James Short', affiliation: 'MD Anderson Cancer Center', type: 'Advisory Board' }
  ] },
  { id: 'k4', name: 'Guillermo Garcia-Manero', specialty: 'Medical Oncology', affiliation: 'MD Anderson Cancer Center', city: 'Houston', state: 'Texas', stateCode: 'TX', type: 'expert', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'patient_advocate', 'scientific', 'industry_engaged', 'digital_opinion_leader', 'clinical_research', 'guideline_authority'], publications: 203, hIndex: 23, trials: 26, lat: 29.76, lng: -95.37, connections: ['k3', 'k5', 'k6', 'k7', 'k14', 'k15', 'k27', 'k29'], npi: '1013078294', persona: 'Patient-Centric Advocate', yearsOfExperience: 33, priority: 'Priority 2', collaborators: [
    { name: 'Naveen Pemmaraju', affiliation: 'University Of Texas M D Anderson Cancer Center', type: 'Co-authorship' },
    { name: 'Hagop Meguerditch Kantarjian', affiliation: 'MD Anderson Cancer Center', type: 'Clinical Trials' },
    { name: 'Naval Gustad Daver', affiliation: 'MD Anderson Cancer Center', type: 'Congress Co-speaker' },
    { name: 'Nicholas James Short', affiliation: 'MD Anderson Cancer Center', type: 'Advisory Board' }
  ] },
  { id: 'k5', name: 'Hagop Meguerditch Kantarjian', specialty: 'Medical Oncology', affiliation: 'MD Anderson Cancer Center', city: 'Houston', state: 'Texas', stateCode: 'TX', type: 'expert', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'thought_leader', 'scientific', 'industry_engaged', 'digital_opinion_leader', 'clinical_research', 'guideline_authority'], publications: 198, hIndex: 30, trials: 25, lat: 29.76, lng: -95.37, connections: ['k3', 'k4', 'k6', 'k7', 'k14', 'k15', 'k27', 'k29'], npi: '1316020290', persona: 'Disease Awareness Driver', yearsOfExperience: 45, priority: 'Priority 2', collaborators: [
    { name: 'Naveen Pemmaraju', affiliation: 'University Of Texas M D Anderson Cancer Center', type: 'Co-authorship' },
    { name: 'Guillermo Garcia-Manero', affiliation: 'MD Anderson Cancer Center', type: 'Clinical Trials' },
    { name: 'Naval Gustad Daver', affiliation: 'MD Anderson Cancer Center', type: 'Congress Co-speaker' },
    { name: 'Nicholas James Short', affiliation: 'MD Anderson Cancer Center', type: 'Advisory Board' }
  ] },
  { id: 'k6', name: 'Naval Gustad Daver', specialty: 'Medical Oncology', affiliation: 'MD Anderson Cancer Center', city: 'Houston', state: 'Texas', stateCode: 'TX', type: 'early', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'industry_engaged', 'digital_opinion_leader', 'scientific', 'clinical_research'], publications: 141, hIndex: 5, trials: 18, lat: 29.76, lng: -95.37, connections: ['k3', 'k4', 'k5', 'k7', 'k14', 'k15', 'k27', 'k29'], npi: '1740422823', persona: 'Innovations Tracker', yearsOfExperience: 0, priority: 'Priority 2', collaborators: [
    { name: 'Naveen Pemmaraju', affiliation: 'University Of Texas M D Anderson Cancer Center', type: 'Co-authorship' },
    { name: 'Guillermo Garcia-Manero', affiliation: 'MD Anderson Cancer Center', type: 'Clinical Trials' },
    { name: 'Hagop Meguerditch Kantarjian', affiliation: 'MD Anderson Cancer Center', type: 'Congress Co-speaker' },
    { name: 'Nicholas James Short', affiliation: 'MD Anderson Cancer Center', type: 'Advisory Board' }
  ] },
  { id: 'k7', name: 'Nicholas James Short', specialty: 'Medical Oncology', affiliation: 'MD Anderson Cancer Center', city: 'Houston', state: 'Texas', stateCode: 'TX', type: 'emerging', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'thought_leader', 'scientific', 'industry_engaged', 'digital_opinion_leader', 'clinical_research', 'guideline_authority'], publications: 199, hIndex: 15, trials: 25, lat: 29.76, lng: -95.37, connections: ['k3', 'k4', 'k5', 'k6', 'k14', 'k15', 'k27', 'k29'], npi: '1396039178', persona: 'Practicing Evidence Advocate', yearsOfExperience: 0, priority: 'Priority 2', collaborators: [
    { name: 'Naveen Pemmaraju', affiliation: 'University Of Texas M D Anderson Cancer Center', type: 'Co-authorship' },
    { name: 'Guillermo Garcia-Manero', affiliation: 'MD Anderson Cancer Center', type: 'Clinical Trials' },
    { name: 'Hagop Meguerditch Kantarjian', affiliation: 'MD Anderson Cancer Center', type: 'Congress Co-speaker' },
    { name: 'Naval Gustad Daver', affiliation: 'MD Anderson Cancer Center', type: 'Advisory Board' }
  ] },
  { id: 'k8', name: 'Rami Salah Komrokji', specialty: 'Medical Oncology', affiliation: 'Lower Keys Medical Center', city: 'Tampa', state: 'Florida', stateCode: 'FL', type: 'early', sphereOfInfluence: 'national', indication: 'Acute Myeloid Leukemia', category: ['kol', 'patient_advocate', 'industry_engaged', 'digital_opinion_leader', 'scientific', 'clinical_research', 'guideline_authority'], publications: 114, hIndex: 5, trials: 14, lat: 27.95, lng: -82.46, connections: ['k32'], npi: '1942266929', persona: 'Patient-Centric Advocate', yearsOfExperience: 28, priority: 'Priority 2', collaborators: [
    { name: 'Jingsong Zhang', affiliation: 'H. Lee Moffitt Cancer Center and Research Institute', type: 'Co-authorship' }
  ] },
  { id: 'k9', name: 'Ying Li', specialty: 'Medical Oncology', affiliation: 'Methodist Health System', city: 'Royal Oak', state: 'Michigan', stateCode: 'MI', type: 'emerging', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'industry_engaged', 'scientific'], publications: 54, hIndex: 7, trials: 7, lat: 42.49, lng: -83.14, connections: ['k8', 'k10'], npi: '1043265168', persona: 'Innovations Tracker', yearsOfExperience: 0, priority: 'Priority 2', collaborators: [
    { name: 'Rami Salah Komrokji', affiliation: 'Lower Keys Medical Center', type: 'Co-authorship' },
    { name: 'Vinod A Pullarkat', affiliation: 'Academic Medical Center', type: 'Clinical Trials' }
  ] },
  { id: 'k10', name: 'Vinod A Pullarkat', specialty: 'Medical Oncology', affiliation: 'Academic Medical Center', city: 'Duarte', state: 'California', stateCode: 'CA', type: 'expert', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific', 'industry_engaged', 'clinical_research', 'guideline_authority'], publications: 68, hIndex: 10, trials: 8, lat: 34.14, lng: -117.97, connections: ['k9', 'k11'], npi: '1164433645', persona: 'Innovations Tracker', yearsOfExperience: 33, priority: 'Priority 2', collaborators: [
    { name: 'Ying Li', affiliation: 'Methodist Health System', type: 'Co-authorship' },
    { name: 'Ying Li', affiliation: 'Banner University Medical Center', type: 'Clinical Trials' }
  ] },
  { id: 'k11', name: 'Ying Li', specialty: 'Medical Oncology', affiliation: 'Banner University Medical Center', city: 'Gilbert', state: 'Arizona', stateCode: 'AZ', type: 'expert', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'industry_engaged', 'scientific'], publications: 54, hIndex: 7, trials: 7, lat: 33.35, lng: -111.79, connections: ['k31'], npi: '1235398371', persona: 'Innovations Tracker', yearsOfExperience: 27, priority: 'Priority 2', collaborators: [
    { name: 'Li Zhang', affiliation: 'Banner University Medical Center', type: 'Co-authorship' }
  ] },
  { id: 'k12', name: 'Yi Wang', specialty: 'Medical Oncology', affiliation: 'Academic Medical Center', city: 'Norfolk', state: 'Virginia', stateCode: 'VA', type: 'emerging', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'industry_engaged', 'scientific'], publications: 54, hIndex: 7, trials: 7, lat: 36.85, lng: -76.29, connections: ['k11', 'k13'], npi: '1306266804', persona: 'Innovations Tracker', yearsOfExperience: 0, priority: 'Priority 2', collaborators: [
    { name: 'Ying Li', affiliation: 'Banner University Medical Center', type: 'Co-authorship' },
    { name: 'Ying Wang', affiliation: 'Boston Medical Center South', type: 'Clinical Trials' }
  ] },
  { id: 'k13', name: 'Ying Wang', specialty: 'Medical Oncology', affiliation: 'Boston Medical Center South', city: 'Brockton', state: 'Massachusetts', stateCode: 'MA', type: 'early', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific', 'industry_engaged'], publications: 55, hIndex: 7, trials: 7, lat: 42.08, lng: -71.02, connections: ['k12', 'k14'], npi: '1427030154', persona: 'Innovations Tracker', yearsOfExperience: 0, priority: 'Priority 2', collaborators: [
    { name: 'Yi Wang', affiliation: 'Academic Medical Center', type: 'Co-authorship' },
    { name: 'Marina Yurievna Konopleva', affiliation: 'MD Anderson Cancer Center', type: 'Clinical Trials' }
  ] },
  { id: 'k14', name: 'Marina Yurievna Konopleva', specialty: 'Medical Oncology', affiliation: 'MD Anderson Cancer Center', city: 'Bronx', state: 'New York', stateCode: 'NY', type: 'early', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific', 'industry_engaged', 'clinical_research', 'guideline_authority'], publications: 64, hIndex: 18, trials: 8, lat: 40.84, lng: -73.87, connections: ['k4', 'k5', 'k6', 'k7', 'k27'], npi: '1518063486', persona: 'Innovations Tracker', yearsOfExperience: 0, priority: 'Priority 2', collaborators: [
    { name: 'Guillermo Garcia-Manero', affiliation: 'MD Anderson Cancer Center', type: 'Co-authorship' },
    { name: 'Hagop Meguerditch Kantarjian', affiliation: 'MD Anderson Cancer Center', type: 'Clinical Trials' },
    { name: 'Naval Gustad Daver', affiliation: 'MD Anderson Cancer Center', type: 'Congress Co-speaker' },
    { name: 'Nicholas James Short', affiliation: 'MD Anderson Cancer Center', type: 'Advisory Board' }
  ] },
  { id: 'k15', name: 'Merry Chen', specialty: 'Psychiatry', affiliation: 'Academic Medical Center', city: 'Houston', state: 'Texas', stateCode: 'TX', type: 'emerging', sphereOfInfluence: 'regional', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific'], publications: 28, hIndex: 7, trials: 3, lat: 29.76, lng: -95.37, connections: ['k3', 'k4', 'k5', 'k6', 'k7', 'k27', 'k29'], npi: '1003022013', persona: 'Innovations Tracker', yearsOfExperience: 0, priority: 'Priority 2', collaborators: [
    { name: 'Naveen Pemmaraju', affiliation: 'University Of Texas M D Anderson Cancer Center', type: 'Co-authorship' },
    { name: 'Guillermo Garcia-Manero', affiliation: 'MD Anderson Cancer Center', type: 'Clinical Trials' },
    { name: 'Hagop Meguerditch Kantarjian', affiliation: 'MD Anderson Cancer Center', type: 'Congress Co-speaker' },
    { name: 'Naval Gustad Daver', affiliation: 'MD Anderson Cancer Center', type: 'Advisory Board' }
  ] },
  { id: 'k16', name: 'Yong Li', specialty: 'Psychiatry', affiliation: 'Academic Medical Center', city: 'MENASHA', state: 'Wisconsin', stateCode: 'WI', type: 'emerging', sphereOfInfluence: 'regional', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific'], publications: 28, hIndex: 7, trials: 3, lat: 44.21, lng: -88.45, connections: ['k15', 'k17'], npi: '1003977836', persona: 'Innovations Tracker', yearsOfExperience: 19, priority: 'Priority 2', collaborators: [
    { name: 'Merry Chen', affiliation: 'Academic Medical Center', type: 'Co-authorship' },
    { name: 'Sharon Kim', affiliation: 'Academic Medical Center', type: 'Clinical Trials' }
  ] },
  { id: 'k17', name: 'Sharon Kim', specialty: 'Psychiatry', affiliation: 'Academic Medical Center', city: 'ORANGE', state: 'California', stateCode: 'CA', type: 'emerging', sphereOfInfluence: 'national', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific'], publications: 28, hIndex: 7, trials: 3, lat: 33.79, lng: -117.85, connections: ['k16', 'k18'], npi: '1013192426', persona: 'Innovations Tracker', yearsOfExperience: 0, priority: 'Priority 2', collaborators: [
    { name: 'Yong Li', affiliation: 'Academic Medical Center', type: 'Co-authorship' },
    { name: 'Xin Chen', affiliation: 'Academic Medical Center', type: 'Clinical Trials' }
  ] },
  { id: 'k18', name: 'Xin Chen', specialty: 'Endocrinology', affiliation: 'Academic Medical Center', city: 'LOS ANGELES', state: 'California', stateCode: 'CA', type: 'emerging', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific'], publications: 38, hIndex: 8, trials: 4, lat: 34.05, lng: -118.24, connections: ['k17', 'k19'], npi: '1033573241', persona: 'Innovations Tracker', yearsOfExperience: 8, priority: 'Priority 2', collaborators: [
    { name: 'Sharon Kim', affiliation: 'Academic Medical Center', type: 'Co-authorship' },
    { name: 'Yu Liu', affiliation: 'Lutheran Health Network', type: 'Clinical Trials' }
  ] },
  { id: 'k19', name: 'Yu Liu', specialty: 'Neurology', affiliation: 'Lutheran Health Network', city: 'Crown Point', state: 'Indiana', stateCode: 'IN', type: 'expert', sphereOfInfluence: 'national', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific'], publications: 28, hIndex: 7, trials: 3, lat: 41.42, lng: -87.37, connections: ['k18', 'k20'], npi: '1043415706', persona: 'Innovations Tracker', yearsOfExperience: 34, priority: 'Priority 2', collaborators: [
    { name: 'Xin Chen', affiliation: 'Academic Medical Center', type: 'Co-authorship' },
    { name: 'Jie Li', affiliation: 'Academic Medical Center', type: 'Clinical Trials' }
  ] },
  { id: 'k20', name: 'Jie Li', specialty: 'Medical Oncology', affiliation: 'Academic Medical Center', city: 'Philadelphia', state: 'Pennsylvania', stateCode: 'PA', type: 'emerging', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific'], publications: 33, hIndex: 7, trials: 4, lat: 39.95, lng: -75.17, connections: ['k19', 'k21'], npi: '1043571250', persona: 'Innovations Tracker', yearsOfExperience: 0, priority: 'Priority 2', collaborators: [
    { name: 'Yu Liu', affiliation: 'Lutheran Health Network', type: 'Co-authorship' },
    { name: 'Xi Wang', affiliation: 'Lakes Regional Healthcare', type: 'Clinical Trials' }
  ] },
  { id: 'k21', name: 'Xi Wang', specialty: 'Neurology', affiliation: 'Lakes Regional Healthcare', city: 'EDISON', state: 'New Jersey', stateCode: 'NJ', type: 'emerging', sphereOfInfluence: 'regional', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific'], publications: 28, hIndex: 7, trials: 3, lat: 40.52, lng: -74.41, connections: ['k20', 'k22'], npi: '1043797392', persona: 'Innovations Tracker', yearsOfExperience: 10, priority: 'Priority 2', collaborators: [
    { name: 'Jie Li', affiliation: 'Academic Medical Center', type: 'Co-authorship' },
    { name: 'Yan Zhang', affiliation: 'Einstein Center One Radiology', type: 'Clinical Trials' }
  ] },
  { id: 'k22', name: 'Yan Zhang', specialty: 'Neurology', affiliation: 'Einstein Center One Radiology', city: 'PHILADELPHIA', state: 'Pennsylvania', stateCode: 'PA', type: 'emerging', sphereOfInfluence: 'national', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific'], publications: 28, hIndex: 7, trials: 3, lat: 39.95, lng: -75.17, connections: ['k21', 'k23'], npi: '1053370395', persona: 'Innovations Tracker', yearsOfExperience: 0, priority: 'Priority 2', collaborators: [
    { name: 'Xi Wang', affiliation: 'Lakes Regional Healthcare', type: 'Co-authorship' },
    { name: 'Jie Chen', affiliation: 'Peacehealth Sacred Heart Medical Center At Riverbend', type: 'Clinical Trials' }
  ] },
  { id: 'k23', name: 'Jie Chen', specialty: 'Psychiatry', affiliation: 'Peacehealth Sacred Heart Medical Center At Riverbend', city: 'CHEYENNE', state: 'Wyoming', stateCode: 'WY', type: 'emerging', sphereOfInfluence: 'regional', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific'], publications: 28, hIndex: 7, trials: 3, lat: 41.14, lng: -104.82, connections: ['k22', 'k24'], npi: '1053693937', persona: 'Innovations Tracker', yearsOfExperience: 13, priority: 'Priority 2', collaborators: [
    { name: 'Yan Zhang', affiliation: 'Einstein Center One Radiology', type: 'Co-authorship' },
    { name: 'Yiping Yang', affiliation: 'Ohio State University Wexner Medical Center', type: 'Clinical Trials' }
  ] },
  { id: 'k24', name: 'Yiping Yang', specialty: 'Medical Oncology', affiliation: 'Ohio State University Wexner Medical Center', city: 'Columbus', state: 'Ohio', stateCode: 'OH', type: 'expert', sphereOfInfluence: 'regional', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific', 'clinical_research'], publications: 28, hIndex: 7, trials: 3, lat: 39.96, lng: -83.0, connections: ['k23', 'k25'], npi: '1063596989', persona: 'Innovations Tracker', yearsOfExperience: 39, priority: 'Priority 2', collaborators: [
    { name: 'Jie Chen', affiliation: 'Peacehealth Sacred Heart Medical Center At Riverbend', type: 'Co-authorship' },
    { name: 'Xuan Li', affiliation: 'M Health Fairview Masonic Childrens Hospital', type: 'Clinical Trials' }
  ] },
  { id: 'k25', name: 'Xuan Li', specialty: 'Medical Oncology', affiliation: 'M Health Fairview Masonic Childrens Hospital', city: 'Minneapolis', state: 'Minnesota', stateCode: 'MN', type: 'emerging', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific'], publications: 41, hIndex: 8, trials: 5, lat: 44.98, lng: -93.27, connections: ['k24', 'k26'], npi: '1073018362', persona: 'Innovations Tracker', yearsOfExperience: 0, priority: 'Priority 2', collaborators: [
    { name: 'Yiping Yang', affiliation: 'Ohio State University Wexner Medical Center', type: 'Co-authorship' },
    { name: 'Chien-Shing Chen', affiliation: 'Loma Linda University Health', type: 'Clinical Trials' }
  ] },
  { id: 'k26', name: 'Chien-Shing Chen', specialty: 'Medical Oncology', affiliation: 'Loma Linda University Health', city: 'Loma Linda', state: 'California', stateCode: 'CA', type: 'expert', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific', 'clinical_research', 'guideline_authority'], publications: 45, hIndex: 8, trials: 5, lat: 34.05, lng: -117.26, connections: ['k25', 'k27'], npi: '1073542692', persona: 'Innovations Tracker', yearsOfExperience: 39, priority: 'Priority 2', collaborators: [
    { name: 'Xuan Li', affiliation: 'M Health Fairview Masonic Childrens Hospital', type: 'Co-authorship' },
    { name: 'Tapan Mahendra Kadia', affiliation: 'MD Anderson Cancer Center', type: 'Clinical Trials' }
  ] },
  { id: 'k27', name: 'Tapan Mahendra Kadia', specialty: 'Medical Oncology', affiliation: 'MD Anderson Cancer Center', city: 'Houston', state: 'Texas', stateCode: 'TX', type: 'emerging', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific', 'digital_opinion_leader', 'clinical_research'], publications: 84, hIndex: 19, trials: 10, lat: 29.76, lng: -95.37, connections: ['k3', 'k4', 'k5', 'k6', 'k7', 'k14', 'k15', 'k29'], npi: '1083703698', persona: 'Innovations Tracker', yearsOfExperience: 0, priority: 'Priority 2', collaborators: [
    { name: 'Naveen Pemmaraju', affiliation: 'University Of Texas M D Anderson Cancer Center', type: 'Co-authorship' },
    { name: 'Guillermo Garcia-Manero', affiliation: 'MD Anderson Cancer Center', type: 'Clinical Trials' },
    { name: 'Hagop Meguerditch Kantarjian', affiliation: 'MD Anderson Cancer Center', type: 'Congress Co-speaker' },
    { name: 'Naval Gustad Daver', affiliation: 'MD Anderson Cancer Center', type: 'Advisory Board' }
  ] },
  { id: 'k28', name: 'Yu Zhang', specialty: 'Medical Oncology', affiliation: 'Va Connecticut Healthcare System', city: 'New Haven', state: 'Connecticut', stateCode: 'CT', type: 'emerging', sphereOfInfluence: 'global', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific'], publications: 39, hIndex: 8, trials: 5, lat: 41.31, lng: -72.93, connections: ['k27', 'k29'], npi: '1083932578', persona: 'Innovations Tracker', yearsOfExperience: 14, priority: 'Priority 2', collaborators: [
    { name: 'Tapan Mahendra Kadia', affiliation: 'MD Anderson Cancer Center', type: 'Co-authorship' },
    { name: 'Sa Wang', affiliation: 'The University Of Texas Health Science Center At Houston', type: 'Clinical Trials' }
  ] },
  { id: 'k29', name: 'Sa Wang', specialty: 'Medical Oncology', affiliation: 'The University Of Texas Health Science Center At Houston', city: 'Houston', state: 'Texas', stateCode: 'TX', type: 'emerging', sphereOfInfluence: 'national', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific'], publications: 28, hIndex: 7, trials: 3, lat: 29.76, lng: -95.37, connections: ['k3', 'k4', 'k5', 'k6', 'k7', 'k15', 'k27'], npi: '1093798845', persona: 'Innovations Tracker', yearsOfExperience: 0, priority: 'Priority 2', collaborators: [
    { name: 'Naveen Pemmaraju', affiliation: 'University Of Texas M D Anderson Cancer Center', type: 'Co-authorship' },
    { name: 'Guillermo Garcia-Manero', affiliation: 'MD Anderson Cancer Center', type: 'Clinical Trials' },
    { name: 'Hagop Meguerditch Kantarjian', affiliation: 'MD Anderson Cancer Center', type: 'Congress Co-speaker' },
    { name: 'Naval Gustad Daver', affiliation: 'MD Anderson Cancer Center', type: 'Advisory Board' }
  ] },
  { id: 'k30', name: 'Hao Wang', specialty: 'Dermatology', affiliation: 'Advanced Dermatology Northwest', city: 'Kirkland', state: 'Washington', stateCode: 'WA', type: 'expert', sphereOfInfluence: 'regional', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific'], publications: 28, hIndex: 7, trials: 3, lat: 47.68, lng: -122.21, connections: ['k29', 'k31'], npi: '1093873036', persona: 'Innovations Tracker', yearsOfExperience: 26, priority: 'Priority 2', collaborators: [
    { name: 'Sa Wang', affiliation: 'The University Of Texas Health Science Center At Houston', type: 'Co-authorship' },
    { name: 'Li Zhang', affiliation: 'Banner University Medical Center', type: 'Clinical Trials' }
  ] },
  { id: 'k31', name: 'Li Zhang', specialty: 'Cardiology', affiliation: 'Banner University Medical Center', city: 'ALBANY', state: 'New York', stateCode: 'NY', type: 'expert', sphereOfInfluence: 'national', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific'], publications: 28, hIndex: 7, trials: 3, lat: 42.65, lng: -73.75, connections: ['k11'], npi: '1104252998', persona: 'Innovations Tracker', yearsOfExperience: 28, priority: 'Priority 2', collaborators: [
    { name: 'Ying Li', affiliation: 'Banner University Medical Center', type: 'Co-authorship' }
  ] },
  { id: 'k32', name: 'Jingsong Zhang', specialty: 'Medical Oncology', affiliation: 'H. Lee Moffitt Cancer Center and Research Institute', city: 'Tampa', state: 'Florida', stateCode: 'FL', type: 'expert', sphereOfInfluence: 'national', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific', 'clinical_research'], publications: 28, hIndex: 7, trials: 3, lat: 27.95, lng: -82.46, connections: ['k8'], npi: '1124227780', persona: 'Innovations Tracker', yearsOfExperience: 28, priority: 'Priority 2', collaborators: [
    { name: 'Rami Salah Komrokji', affiliation: 'Lower Keys Medical Center', type: 'Co-authorship' }
  ] },
  { id: 'k33', name: 'Hao Yang', specialty: 'Cardiology', affiliation: 'Guthrie Health System', city: 'SAYRE', state: 'Pennsylvania', stateCode: 'PA', type: 'emerging', sphereOfInfluence: 'national', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific'], publications: 28, hIndex: 7, trials: 3, lat: 41.98, lng: -76.52, connections: ['k32', 'k34'], npi: '1124472683', persona: 'Innovations Tracker', yearsOfExperience: 8, priority: 'Priority 2', collaborators: [
    { name: 'Jingsong Zhang', affiliation: 'H. Lee Moffitt Cancer Center and Research Institute', type: 'Co-authorship' },
    { name: 'Yan Liu', affiliation: 'Ascension Seton Medical Center Austin', type: 'Clinical Trials' }
  ] },
  { id: 'k34', name: 'Yan Liu', specialty: 'Cardiology', affiliation: 'Ascension Seton Medical Center Austin', city: 'AUSTIN', state: 'Texas', stateCode: 'TX', type: 'expert', sphereOfInfluence: 'national', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific'], publications: 28, hIndex: 7, trials: 3, lat: 30.27, lng: -97.74, connections: ['k33', 'k35'], npi: '1134446172', persona: 'Innovations Tracker', yearsOfExperience: 25, priority: 'Priority 2', collaborators: [
    { name: 'Hao Yang', affiliation: 'Guthrie Health System', type: 'Co-authorship' },
    { name: 'Siao-Yi Wang', affiliation: 'Loyola University Medical Center', type: 'Clinical Trials' }
  ] },
  { id: 'k35', name: 'Siao-Yi Wang', specialty: 'Medical Oncology', affiliation: 'Loyola University Medical Center', city: 'Sacramento', state: 'California', stateCode: 'CA', type: 'emerging', sphereOfInfluence: 'national', indication: 'Acute Myeloid Leukemia', category: ['kol', 'scientific'], publications: 28, hIndex: 7, trials: 3, lat: 38.58, lng: -121.49, connections: ['k34'], npi: '1134540859', persona: 'Innovations Tracker', yearsOfExperience: 14, priority: 'Priority 2', collaborators: [
    { name: 'Yan Liu', affiliation: 'Ascension Seton Medical Center Austin', type: 'Co-authorship' }
  ] },
];

// Additional KOLs from Page 5 of the spreadsheet (not in Page 1 scoring data)
interface RawKOL {
  npi: string;
  name: string;
  specialty: string;
  affiliation: string;
  city: string;
  state: string;
}

const additionalRawKols: RawKOL[] = [
  { npi: '1154717155', name: 'Xiao Wang', specialty: 'Neurology', affiliation: 'Hennepin Healthcare', city: 'SHOREVIEW', state: 'MN' },
  { npi: '1518971027', name: 'Jiangping Liu', specialty: 'Neurology', affiliation: 'Baylor Scott & White', city: 'Fort Worth', state: 'TX' },
  { npi: '1518129188', name: 'Hemant Sreenivasa Murthy', specialty: 'Medical Oncology', affiliation: '', city: 'Jacksonville', state: 'FL' },
  { npi: '1174977300', name: 'Yi Wang', specialty: 'Psychiatry', affiliation: '', city: 'PHILADELPHIA', state: 'PA' },
  { npi: '1639102486', name: 'Jennifer Liu', specialty: 'Psychiatry', affiliation: '', city: 'SAN FRANCISCO', state: 'CA' },
  { npi: '1184707812', name: 'Jennifer Liu', specialty: 'Psychiatry', affiliation: '', city: 'NEW YORK', state: 'NY' },
  { npi: '1215108303', name: 'Elias Joseph Jabbour', specialty: 'Medical Oncology', affiliation: 'MD Anderson Cancer Center', city: 'Houston', state: 'TX' },
  { npi: '1235399783', name: 'James Huang', specialty: 'Cardiology', affiliation: '', city: 'NEW YORK', state: 'NY' },
  { npi: '1124139738', name: 'Roland Bruno Walter', specialty: 'Medical Oncology', affiliation: 'University Of Washington Medical Center', city: 'Seattle', state: 'WA' },
  { npi: '1215219522', name: 'James Kim', specialty: 'Medical Oncology', affiliation: 'Parkland Health And Hospital System', city: 'Dallas', state: 'TX' },
  { npi: '1124227483', name: 'Matthew Joseph Wieduwilt', specialty: 'Medical Oncology', affiliation: 'UC San Diego Health', city: 'Winston Salem', state: 'NC' },
  { npi: '1225046147', name: 'Anthony Selwyn Stein', specialty: 'Medical Oncology', affiliation: 'City of Hope', city: 'Duarte', state: 'CA' },
  { npi: '1235206285', name: 'Ehab Latif Atallah', specialty: 'Medical Oncology', affiliation: 'Froedtert Health', city: 'Milwaukee', state: 'WI' },
  { npi: '1154449114', name: 'Prithviraj Bose', specialty: 'Medical Oncology', affiliation: 'MD Anderson Cancer Center', city: 'Houston', state: 'TX' },
  { npi: '1205907169', name: 'Jinchul Kim', specialty: 'Medical Oncology', affiliation: 'U.S. Department of Veterans Affairs', city: 'Lansdowne', state: 'VA' },
  { npi: '1578660304', name: 'Yan Li', specialty: 'Cardiology', affiliation: 'Northwell Health', city: 'TARRYTOWN', state: 'NY' },
  { npi: '1356846026', name: 'Yuan Liu', specialty: 'Psychiatry', affiliation: 'NYU Langone Health', city: 'NEW YORK', state: 'NY' },
  { npi: '1346829082', name: 'Yu Wang', specialty: 'Dermatology', affiliation: 'Atrium Health Wake Forest Baptist', city: 'Port Jefferson', state: 'NY' },
  { npi: '1063733343', name: 'David Andrew Sallman', specialty: 'Medical Oncology', affiliation: 'H. Lee Moffitt Cancer Center', city: 'Tampa', state: 'FL' },
  { npi: '1316000771', name: 'Courtney Denton Dinardo', specialty: 'Medical Oncology', affiliation: 'MD Anderson Cancer Center', city: 'Houston', state: 'TX' },
  { npi: '1417992397', name: 'Howard Burris', specialty: 'Medical Oncology', affiliation: '', city: 'Nashville', state: 'TN' },
  { npi: '1336670413', name: 'Xia Li', specialty: 'Psychiatry', affiliation: 'UC San Diego School Of Medicine', city: 'SAN DIEGO', state: 'CA' },
  { npi: '1316069768', name: 'Jay Yang', specialty: 'Medical Oncology', affiliation: 'Karmanos Cancer Institute', city: 'Detroit', state: 'MI' },
  { npi: '1063670339', name: 'Sikander Ailawadhi', specialty: 'Medical Oncology', affiliation: '', city: 'Jacksonville', state: 'FL' },
  { npi: '1396906657', name: 'William Bruce Donnellan', specialty: 'Medical Oncology', affiliation: '', city: 'Chattanooga', state: 'TN' },
  { npi: '1114100047', name: 'Eytan Moshe Stein', specialty: 'Medical Oncology', affiliation: 'Memorial Sloan Kettering Cancer Center', city: 'New York', state: 'NY' },
  { npi: '1437263506', name: 'Michael Andreeff', specialty: 'Medical Oncology', affiliation: 'University Of Texas M D Anderson Cancer Center', city: 'Houston', state: 'TX' },
  { npi: '1376962639', name: 'Xuan Wang', specialty: 'Cardiology', affiliation: 'Lahey Health', city: 'BEVERLY', state: 'MA' },
  { npi: '1033176581', name: 'Hope S Rugo', specialty: 'Medical Oncology', affiliation: 'UCSF Health', city: 'SAN FRANCISCO', state: 'CA' },
  { npi: '1255303343', name: 'Michael M Boyiadzis', specialty: 'Medical Oncology', affiliation: 'University of Pittsburgh Medical Center', city: 'Pittsburgh', state: 'PA' },
  { npi: '1366541054', name: 'Richard Eugene Champlin', specialty: 'Medical Oncology', affiliation: 'MD Anderson Cancer Center', city: 'Houston', state: 'TX' },
  { npi: '1518192236', name: 'Jing Wang', specialty: 'Psychiatry', affiliation: '', city: 'BROOKLYN', state: 'NY' },
  { npi: '1346268711', name: 'Richard Aplenc', specialty: 'Medical Oncology', affiliation: "Children's Hospital of Philadelphia", city: 'Philadelphia', state: 'PA' },
  { npi: '1184006769', name: 'Yan Wang', specialty: 'Neurology', affiliation: 'Washington University School Of Medicine', city: 'SAINT LOUIS', state: 'MO' },
  { npi: '1376727115', name: 'Mrinal Mahesh Patnaik', specialty: 'Medical Oncology', affiliation: 'Mayo Clinic', city: 'Rochester', state: 'MN' },
  { npi: '1164471488', name: 'Catherine C Smith', specialty: 'Medical Oncology', affiliation: 'UCSF Health', city: 'San Francisco', state: 'CA' },
  { npi: '1558542209', name: 'Brian Andrew Jonas', specialty: 'Medical Oncology', affiliation: 'University of California', city: 'Sacramento', state: 'CA' },
  { npi: '1356543169', name: 'Faiz Anwer', specialty: 'Medical Oncology', affiliation: 'Cleveland Clinic', city: 'Cleveland', state: 'OH' },
  { npi: '1437593118', name: 'Jin Zhou', specialty: 'Neurology', affiliation: 'Mount Sinai Health System', city: 'FLUSHING', state: 'NY' },
  { npi: '1184611881', name: 'Li Zhang', specialty: 'Neurology', affiliation: 'Edward Hospital', city: 'Naperville', state: 'IL' },
  { npi: '1235457961', name: 'Jun Li', specialty: 'Cardiology', affiliation: 'University Hospitals', city: 'CLEVELAND', state: 'OH' },
  { npi: '1447422431', name: 'Dongmei Wang', specialty: 'Medical Oncology', affiliation: 'Adventist Health', city: 'Rockville', state: 'MD' },
  { npi: '1265453070', name: 'Michael Alan Thompson', specialty: 'Medical Oncology', affiliation: 'Aurora St Lukes Medical Center', city: 'Summit', state: 'WI' },
  { npi: '1194798736', name: 'Yu Wang', specialty: 'Medical Oncology', affiliation: 'Montefiore Saint Lukes Cornwall', city: 'Newburgh', state: 'NY' },
  { npi: '1285724138', name: 'Bart Lee Scott', specialty: 'Medical Oncology', affiliation: 'UW Medicine', city: 'Seattle', state: 'WA' },
  { npi: '1578798369', name: 'Neil Curtis Dunavin', specialty: 'Medical Oncology', affiliation: '', city: 'San Francisco', state: 'CA' },
  { npi: '1417990367', name: 'Ian Winchester Flinn', specialty: 'Medical Oncology', affiliation: '', city: 'Nashville', state: 'TN' },
  { npi: '1063641157', name: 'Sameem Mohammed Abedin', specialty: 'Medical Oncology', affiliation: 'Froedtert Health', city: 'Milwaukee', state: 'WI' },
  { npi: '1376832998', name: 'Song Li', specialty: 'Cardiology', affiliation: 'University Of Washington Medical Center', city: 'SEATTLE', state: 'WA' },
  { npi: '1487762118', name: 'Sagar Lonial', specialty: 'Medical Oncology', affiliation: 'Emory University Hospital', city: 'Atlanta', state: 'GA' },
  { npi: '1437259215', name: 'Suman Kambhampati', specialty: 'Medical Oncology', affiliation: 'University of Kansas Health System', city: 'Kansas City', state: 'MO' },
  { npi: '1649234790', name: 'Thomas George Martin', specialty: 'Medical Oncology', affiliation: 'University of California', city: 'San Francisco', state: 'CA' },
  { npi: '1194765677', name: 'Ivana Gojo', specialty: 'Medical Oncology', affiliation: 'Johns Hopkins Medicine', city: 'Baltimore', state: 'MD' },
  { npi: '1417319617', name: 'Yumeng Li', specialty: 'Dermatology', affiliation: 'Conway Medical Center', city: 'Miami', state: 'FL' },
  { npi: '1447292982', name: 'Selina M Luger', specialty: 'Medical Oncology', affiliation: 'Hospital Of Univ Of Pennsylvania', city: 'Philadelphia', state: 'PA' },
  { npi: '1659459113', name: 'Nitin Jain', specialty: 'Medical Oncology', affiliation: 'MD Anderson Cancer Center', city: 'Houston', state: 'TX' },
  { npi: '1043292246', name: 'Peter Westervelt', specialty: 'Medical Oncology', affiliation: 'Siteman Cancer Center', city: 'Brunswick', state: 'ME' },
  { npi: '1265494124', name: 'Karen Patricia Seiter', specialty: 'Medical Oncology', affiliation: '', city: 'Poughkeepsie', state: 'NY' },
  { npi: '1043346877', name: 'David Alan Rizzieri', specialty: 'Medical Oncology', affiliation: 'Novant Health', city: 'Charlotte', state: 'NC' },
  { npi: '1487156782', name: 'Guillermo Montalban-Bravo', specialty: 'Medical Oncology', affiliation: 'MD Anderson Cancer Center', city: 'Houston', state: 'TX' },
  { npi: '1255544680', name: 'Mark Andrew Schroeder', specialty: 'Medical Oncology', affiliation: 'Barnes Jewish Hospital', city: 'Saint Louis', state: 'MO' },
  { npi: '1184851156', name: 'Jie Zhang', specialty: 'Cardiology', affiliation: 'Magee Womens Hospital', city: 'PITTSBURGH', state: 'PA' },
  { npi: '1497848279', name: 'William George Wierda', specialty: 'Medical Oncology', affiliation: 'MD Anderson Cancer Center', city: 'Houston', state: 'TX' },
  { npi: '1154447233', name: 'Todd Arthur Fehniger', specialty: 'Medical Oncology', affiliation: '', city: 'Saint Louis', state: 'MO' },
  { npi: '1184858276', name: 'Jiehao Zhou', specialty: 'Medical Oncology', affiliation: '', city: 'Scottsdale', state: 'AZ' },
  { npi: '1013172253', name: 'Tara Lipani Lin', specialty: 'Medical Oncology', affiliation: 'University of Kansas Health System', city: 'Kansas City', state: 'KS' },
  { npi: '1396706503', name: 'John Koreth', specialty: 'Medical Oncology', affiliation: 'Dana-Farber Cancer Institute', city: 'Boston', state: 'MA' },
  { npi: '1609852516', name: 'Eric Stephen Winer', specialty: 'Medical Oncology', affiliation: 'Dana-Farber Cancer Institute', city: 'Boston', state: 'MA' },
  { npi: '1073677209', name: 'Toni Kozhaya Choueiri', specialty: 'Medical Oncology', affiliation: "Brigham and Women's Hospital", city: 'Milford', state: 'MA' },
  { npi: '1174582084', name: 'Jing Zhang', specialty: 'Dermatology', affiliation: '', city: 'Columbia', state: 'SC' },
  { npi: '1417099128', name: 'Jun Lu', specialty: 'Dermatology', affiliation: 'University of Connecticut Health', city: 'Farmington', state: 'CT' },
  { npi: '1083858443', name: 'Tian Zhang', specialty: 'Medical Oncology', affiliation: 'Duke Health', city: 'Dallas', state: 'TX' },
  { npi: '1275627820', name: 'Xin Wang', specialty: 'Medical Oncology', affiliation: 'M Health Fairview', city: 'Minneapolis', state: 'MN' },
  { npi: '1306157995', name: 'Yue Wang', specialty: 'Neurology', affiliation: 'University of Florida', city: 'Gainesville', state: 'FL' },
  { npi: '1356541502', name: 'Deepa Jeyakumar', specialty: 'Medical Oncology', affiliation: 'University of California', city: 'Orange', state: 'CA' },
  { npi: '1902874514', name: 'Alexander Illya Spira', specialty: 'Medical Oncology', affiliation: '', city: 'Fairfax', state: 'VA' },
  { npi: '1508096470', name: 'Ming Li', specialty: 'Endocrinology', affiliation: 'Phoenix VA Health Care System', city: 'PHOENIX', state: 'AZ' },
  { npi: '1508942566', name: 'Harry Paul Erba', specialty: 'Medical Oncology', affiliation: 'Duke University Hospital', city: 'Durham', state: 'NC' },
  { npi: '1023282514', name: 'Melhem Mohammad Solh', specialty: 'Medical Oncology', affiliation: 'Northside Hospital', city: 'Atlanta', state: 'GA' },
  { npi: '1154340792', name: 'Martin Stuart Tallman', specialty: 'Medical Oncology', affiliation: 'Memorial Hospital For Cancer And Allied Diseases', city: 'Chicago', state: 'IL' },
  { npi: '1013922863', name: 'William George Blum', specialty: 'Medical Oncology', affiliation: 'Emory University Hospital', city: 'Atlanta', state: 'GA' },
  { npi: '1053395624', name: 'Michael Brian Maris', specialty: 'Medical Oncology', affiliation: "Presbyterian St. Luke's Medical Center", city: 'Denver', state: 'CO' },
  { npi: '1467560409', name: 'Robert Kenneth Stuart', specialty: 'Medical Oncology', affiliation: 'Musc Medical Center', city: 'Charlotte', state: 'NC' },
  { npi: '1467652172', name: 'Yi Zhang', specialty: 'Cardiology', affiliation: "St Joseph's Health", city: 'SYRACUSE', state: 'NY' },
  { npi: '1568792620', name: 'Shira Naomi Dinner', specialty: 'Medical Oncology', affiliation: 'Northwestern Medicine', city: 'Chicago', state: 'IL' },
  { npi: '1578507976', name: 'Mark James Levis', specialty: 'Medical Oncology', affiliation: 'Johns Hopkins Medicine', city: 'Baltimore', state: 'MD' },
  { npi: '1619182946', name: 'Uma Madhav Borate', specialty: 'Medical Oncology', affiliation: 'Ohio State University Wexner Medical Center', city: 'Columbus', state: 'OH' },
  { npi: '1629177944', name: 'Gautam Borthakur', specialty: 'Medical Oncology', affiliation: 'MD Anderson Cancer Center', city: 'Houston', state: 'TX' },
  { npi: '1548270176', name: 'Rajen Mody', specialty: 'Medical Oncology', affiliation: 'University Of Michigan Health System', city: 'Ann Arbor', state: 'MI' },
  { npi: '1497958896', name: 'Xiaojun Wu', specialty: 'Medical Oncology', affiliation: 'Johns Hopkins Medicine', city: 'Washington', state: 'DC' },
  { npi: '1255351920', name: 'Hillard Michael Lazarus', specialty: 'Medical Oncology', affiliation: 'University Hospitals', city: 'Cleveland', state: 'OH' },
  { npi: '1326518465', name: 'Yuqing Sun', specialty: 'Medical Oncology', affiliation: 'Memorial Sloan Kettering Cancer Center', city: 'New York', state: 'NY' },
  { npi: '1134104920', name: 'Daniel Joseph Deangelo', specialty: 'Medical Oncology', affiliation: '', city: 'Boston', state: 'MA' },
  { npi: '1518946987', name: 'Ayalew Tefferi', specialty: 'Medical Oncology', affiliation: 'Mayo Clinic', city: 'Rochester', state: 'MN' },
  { npi: '1558335935', name: 'Stephen Maxted Ansell', specialty: 'Medical Oncology', affiliation: 'Mayo Clinic', city: 'Rochester', state: 'MN' },
  { npi: '1609238237', name: 'Hannah Lee', specialty: 'Medical Oncology', affiliation: 'Cedars Sinai Medical Center', city: 'Los Angeles', state: 'CA' },
  { npi: '1366737231', name: 'Caspian Oliai', specialty: 'Medical Oncology', affiliation: '', city: 'Los Angeles', state: 'CA' },
  { npi: '1023034337', name: 'Ravi Vij', specialty: 'Medical Oncology', affiliation: 'Barnes-Jewish Hospital', city: 'Saint Louis', state: 'MO' },
  { npi: '1447371786', name: 'Meagan Anne Jacoby', specialty: 'Medical Oncology', affiliation: 'Barnes Jewish Hospital', city: 'Saint Louis', state: 'MO' },
  { npi: '1548358476', name: 'Amir Tahmasb Fathi', specialty: 'Medical Oncology', affiliation: 'Massachusetts General Hospital', city: 'Boston', state: 'MA' },
  { npi: '1619490521', name: 'Hao Wang', specialty: 'Neurology', affiliation: 'University of Washington', city: 'SEATTLE', state: 'WA' },
  { npi: '1124036579', name: 'Steven M. Devine', specialty: 'Medical Oncology', affiliation: '', city: 'Columbus', state: 'OH' },
  { npi: '1578658480', name: 'Jorge Eduardo Cortes', specialty: 'Medical Oncology', affiliation: 'Au Medical Center', city: 'Houston', state: 'TX' },
  { npi: '1205943701', name: 'Todd Michael Cooper', specialty: 'Medical Oncology', affiliation: '', city: 'Seattle', state: 'WA' },
  { npi: '1447288501', name: 'Yuan Chen', specialty: 'Neurology', affiliation: 'Kaiser Permanente', city: 'CARBONDALE', state: 'IL' },
  { npi: '1598864100', name: 'Srdan Verstovsek', specialty: 'Medical Oncology', affiliation: 'MD Anderson Cancer Center', city: 'Houston', state: 'TX' },
  { npi: '1528036894', name: 'Richard Maury Stone', specialty: 'Medical Oncology', affiliation: 'Dana-Farber Cancer Institute', city: 'Boston', state: 'MA' },
  { npi: '1548422900', name: 'Xiaohui Zhang', specialty: 'Medical Oncology', affiliation: 'H. Lee Moffitt Cancer Center', city: 'Tampa', state: 'FL' },
  { npi: '1386625598', name: 'Eunice Sue Wang', specialty: 'Medical Oncology', affiliation: 'Roswell Park Comprehensive Cancer Center', city: 'Buffalo', state: 'NY' },
  { npi: '1306126644', name: 'Saar Israel Gill', specialty: 'Medical Oncology', affiliation: 'Hospital Of Univ Of Pennsylvania', city: 'Philadelphia', state: 'PA' },
  { npi: '1033299524', name: 'Amit K Verma', specialty: 'Medical Oncology', affiliation: 'Montefiore Medicine', city: 'Bronx', state: 'NY' },
  { npi: '1588776678', name: 'Yan Liu', specialty: 'Cardiology', affiliation: 'Ascension Seton Medical Center Austin', city: 'Centreville', state: 'VA' },
  { npi: '1215953534', name: 'Amanda Cashen', specialty: 'Medical Oncology', affiliation: 'Barnes-Jewish Hospital', city: 'Saint Louis', state: 'MO' },
  { npi: '1578862082', name: 'Jing Chen', specialty: 'Medical Oncology', affiliation: 'Hackensack Meridian Health', city: 'Hackensack', state: 'NJ' },
  { npi: '1124222468', name: 'Christopher Simon Hourigan', specialty: 'Medical Oncology', affiliation: 'Johns Hopkins Medicine', city: 'Bethesda', state: 'MD' },
  { npi: '1558577460', name: 'Xu Wang', specialty: 'Cardiology', affiliation: 'OSF HealthCare', city: 'ROCKFORD', state: 'IL' },
  { npi: '1609074574', name: 'Kendra Lynn Sweet', specialty: 'Medical Oncology', affiliation: 'H. Lee Moffitt Cancer Center', city: 'Tampa', state: 'FL' },
  { npi: '1568921476', name: 'Yu Zhang', specialty: 'Psychiatry', affiliation: 'Northwestern Medicine', city: 'CHICAGO', state: 'IL' },
  { npi: '1598732877', name: 'Aref Al-Kali', specialty: 'Medical Oncology', affiliation: 'Mayo Clinic', city: 'Rochester', state: 'MN' },
  { npi: '1588727093', name: 'Wendy Stock', specialty: 'Medical Oncology', affiliation: 'University of Chicago Medicine', city: 'Chicago', state: 'IL' },
  { npi: '1073562351', name: 'David Fredrick Claxton', specialty: 'Medical Oncology', affiliation: 'Penn State Health System', city: 'Hershey', state: 'PA' },
  { npi: '1174797344', name: 'Joshua Franklin Zeidner', specialty: 'Medical Oncology', affiliation: 'University of North Carolina', city: 'Chapel Hill', state: 'NC' },
  { npi: '1457562753', name: 'Ashkan Emadi', specialty: 'Medical Oncology', affiliation: '', city: 'Baltimore', state: 'MD' },
  { npi: '1619132651', name: 'Ping Li', specialty: 'Neurology', affiliation: 'Roswell Park Comprehensive Cancer Center', city: 'Buffalo', state: 'NY' },
  { npi: '1386987840', name: 'David Wang', specialty: 'Dermatology', affiliation: '', city: 'Tampa', state: 'FL' },
  { npi: '1477058386', name: 'Xin Wang', specialty: 'Medical Oncology', affiliation: 'The Childrens Seashore House', city: 'Philadelphia', state: 'PA' },
  { npi: '1578571196', name: 'Zhihong Wang', specialty: 'Medical Oncology', affiliation: 'Virginia Commonwealth University', city: 'Richmond', state: 'VA' },
  { npi: '1194887646', name: 'Olatoyosi M Odenike', specialty: 'Medical Oncology', affiliation: 'University of Chicago Medicine', city: 'Burr Ridge', state: 'IL' },
  { npi: '1609085356', name: 'Armin Ghobadi', specialty: 'Medical Oncology', affiliation: 'Barnes Jewish Hospital', city: 'Saint Louis', state: 'MO' },
  { npi: '1144491390', name: 'Yu Chen', specialty: 'Medical Oncology', affiliation: 'Memorial Hospital For Cancer And Allied Diseases', city: 'New York', state: 'NY' },
  { npi: '1588621031', name: 'Carlos Rafael Bachier', specialty: 'Medical Oncology', affiliation: 'Auxilio Mutuo Hospital', city: 'San Juan', state: 'PR' },
  { npi: '1598963696', name: 'Xiaolin Wu', specialty: 'Medical Oncology', affiliation: '', city: 'Muncie', state: 'IN' },
  { npi: '1316239502', name: 'Jing Li', specialty: 'Medical Oncology', affiliation: 'UT Health Science Center At Houston', city: 'Houston', state: 'TX' },
  { npi: '1417044504', name: 'Gail Judith Roboz', specialty: 'Medical Oncology', affiliation: 'NewYork-Presbyterian', city: 'New York', state: 'NY' },
  { npi: '1164699161', name: 'Iskra Pusic', specialty: 'Medical Oncology', affiliation: 'Barnes Jewish Hospital', city: 'Shiloh', state: 'IL' },
  { npi: '1336332345', name: 'Hongtao Liu', specialty: 'Medical Oncology', affiliation: 'University of Wisconsin Health System', city: 'Madison', state: 'WI' },
  { npi: '1407237597', name: 'Xiaowen Wang', specialty: 'Cardiology', affiliation: '', city: 'BOSTON', state: 'MA' },
  { npi: '1003904889', name: 'Eric Padron', specialty: 'Medical Oncology', affiliation: 'H. Lee Moffitt Cancer Center', city: 'Tampa', state: 'FL' },
  { npi: '1205009024', name: 'Nelli Bejanyan', specialty: 'Medical Oncology', affiliation: 'H. Lee Moffitt Cancer Center', city: 'Tampa', state: 'FL' },
  { npi: '1447315189', name: 'Keith Evan Stockerl-Goldstein', specialty: 'Medical Oncology', affiliation: '', city: 'Saint Louis', state: 'MO' },
  { npi: '1639278880', name: 'Sergio Andres Giralt', specialty: 'Medical Oncology', affiliation: 'Memorial Sloan Kettering Cancer Center', city: 'New York', state: 'NY' },
  { npi: '1639226517', name: 'Stephen Anthony Strickland', specialty: 'Medical Oncology', affiliation: 'TriStar Health', city: 'Nashville', state: 'TN' },
  { npi: '1083665814', name: 'Parameswaran Nair Hari', specialty: 'Medical Oncology', affiliation: 'Froedtert Health', city: 'Milwaukee', state: 'WI' },
  { npi: '1245258045', name: 'Scott Tadashi Tagawa', specialty: 'Medical Oncology', affiliation: 'NewYork-Presbyterian', city: 'New York', state: 'NY' },
  { npi: '1154824936', name: 'Xiaoyi Chen', specialty: 'Medical Oncology', affiliation: '', city: 'Bronx', state: 'NY' },
  { npi: '1497710941', name: 'Mikkael Aaron Sekeres', specialty: 'Medical Oncology', affiliation: 'University of Miami Health System', city: 'Miami', state: 'FL' },
  { npi: '1407019722', name: 'Raajit Kumar Rampal', specialty: 'Medical Oncology', affiliation: 'Memorial Sloan Kettering Cancer Center', city: 'New York', state: 'NY' },
  { npi: '1457319717', name: 'Hetty Eileen Carraway', specialty: 'Medical Oncology', affiliation: 'Cleveland Clinic', city: 'Cleveland', state: 'OH' },
  { npi: '1104854751', name: 'Nashat Yousif Gabrail', specialty: 'Medical Oncology', affiliation: '', city: 'Canton', state: 'OH' },
  { npi: '1396158614', name: 'Yi Sun', specialty: 'Medical Oncology', affiliation: '', city: 'New Brunswick', state: 'NJ' },
  { npi: '1356332639', name: 'Yi-Bin Albert Chen', specialty: 'Medical Oncology', affiliation: '', city: 'Boston', state: 'MA' },
  { npi: '1407134471', name: 'Keri Renee Maher', specialty: 'Medical Oncology', affiliation: 'Virginia Commonwealth University', city: 'Richmond', state: 'VA' },
  { npi: '1366538662', name: 'Xiaoyan Zhang', specialty: 'Psychiatry', affiliation: '', city: 'BRECKSVILLE', state: 'OH' },
  { npi: '1427256254', name: 'Lori Samantha Muffly', specialty: 'Medical Oncology', affiliation: 'Stanford Health Care', city: 'Stanford', state: 'CA' },
  { npi: '1508132382', name: 'Aziz Nazha', specialty: 'Medical Oncology', affiliation: 'Cleveland Clinic', city: 'Cherry Hill', state: 'NJ' },
  { npi: '1083707194', name: 'Farhad Ravandi-Kashani', specialty: 'Medical Oncology', affiliation: 'MD Anderson Cancer Center', city: 'Houston', state: 'TX' },
  { npi: '1245524487', name: 'Aaron David Goldberg', specialty: 'Medical Oncology', affiliation: 'Memorial Sloan Kettering Cancer Center', city: 'New York', state: 'NY' },
  { npi: '1417179391', name: 'Prapti Arvind Patel', specialty: 'Medical Oncology', affiliation: 'UT Southwestern Medical Center', city: 'Dallas', state: 'TX' },
  { npi: '1285791756', name: 'Robert Stuart Negrin', specialty: 'Medical Oncology', affiliation: 'Stanford Health Care', city: 'Stanford', state: 'CA' },
  { npi: '1417303546', name: 'Yifei Zhang', specialty: 'Medical Oncology', affiliation: 'Griffin Hospital', city: 'Derby', state: 'CT' },
  { npi: '1306086152', name: 'Qing Wang', specialty: 'Medical Oncology', affiliation: '', city: 'Newark', state: 'NJ' },
  { npi: '1164854352', name: 'Hao-Wei Wang', specialty: 'Medical Oncology', affiliation: '', city: 'Bethesda', state: 'MD' },
  { npi: '1407048630', name: 'Loretta Jo Nastoupil', specialty: 'Medical Oncology', affiliation: 'MD Anderson Cancer Center', city: 'Houston', state: 'TX' },
  { npi: '1285601831', name: 'Scott Robert Solomon', specialty: 'Medical Oncology', affiliation: 'Northside Hospital', city: 'Atlanta', state: 'GA' },
  { npi: '1316965320', name: 'Camille Nejib Abboud', specialty: 'Medical Oncology', affiliation: '', city: 'Shiloh', state: 'IL' },
  { npi: '1154941201', name: 'Louisa Liu', specialty: 'Medical Oncology', affiliation: '', city: 'Moreno Valley', state: 'CA' },
  { npi: '1598770331', name: 'Tanios Sam Bekaii-Saab', specialty: 'Medical Oncology', affiliation: '', city: 'Phoenix', state: 'AZ' },
  { npi: '1609411289', name: 'Chong Wang', specialty: 'Medical Oncology', affiliation: '', city: 'Jackson', state: 'MS' },
  { npi: '1528262524', name: 'Xueyan Chen', specialty: 'Medical Oncology', affiliation: '', city: 'Seattle', state: 'WA' },
  { npi: '1417918079', name: 'Shaker Dakhil', specialty: 'Medical Oncology', affiliation: '', city: 'Wichita', state: 'KS' },
  { npi: '1528282233', name: 'Yi-Ping Wang', specialty: 'Medical Oncology', affiliation: '', city: 'West Hills', state: 'CA' },
  { npi: '1174526750', name: 'Jeffrey Ely Rubnitz', specialty: 'Medical Oncology', affiliation: '', city: 'Memphis', state: 'TN' },
  { npi: '1588779029', name: 'Yijun Zhu', specialty: 'Medical Oncology', affiliation: '', city: 'Chicago', state: 'IL' },
  { npi: '1295793909', name: 'Shiyong Li', specialty: 'Medical Oncology', affiliation: '', city: 'Atlanta', state: 'GA' },
  { npi: '1518288307', name: 'Na Liu', specialty: 'Medical Oncology', affiliation: '', city: 'Lewiston', state: 'ME' },
  { npi: '1265887418', name: 'Xiaoqiong Wang', specialty: 'Medical Oncology', affiliation: '', city: 'Miami', state: 'FL' },
  { npi: '1417584236', name: 'Shiliang Zhang', specialty: 'Medical Oncology', affiliation: 'Greater Los Angeles VA Healthcare System', city: 'Los Angeles', state: 'CA' },
  { npi: '1083819528', name: 'Amer Methqal Zeidan', specialty: 'Medical Oncology', affiliation: 'Yale University', city: 'New Haven', state: 'CT' },
  { npi: '1497719132', name: 'Xiangyang Li', specialty: 'Psychiatry', affiliation: '', city: 'MILFORD', state: 'MA' },
  { npi: '1609159482', name: 'Hang Wang', specialty: 'Psychiatry', affiliation: '', city: 'GAITHERSBURG', state: 'MD' },
  { npi: '1457320996', name: 'Yin Xu', specialty: 'Medical Oncology', affiliation: '', city: 'Carlsbad', state: 'CA' },
  { npi: '1154598498', name: 'Bhavana Tina Bhatnagar', specialty: 'Medical Oncology', affiliation: '', city: 'Wheeling', state: 'WV' },
  { npi: '1548686256', name: 'Xian Zhang', specialty: 'Psychiatry', affiliation: '', city: 'COLUMBIA', state: 'MD' },
  { npi: '1154591378', name: 'Yingxian Liu', specialty: 'Medical Oncology', affiliation: '', city: 'Brooklyn', state: 'NY' },
  { npi: '1528233293', name: 'Jianping Zhang', specialty: 'Psychiatry', affiliation: '', city: 'GLEN OAKS', state: 'NY' },
  { npi: '1639580707', name: 'Jian Chen', specialty: 'Psychiatry', affiliation: '', city: 'ALLENTOWN', state: 'PA' },
  { npi: '1548340524', name: 'Jing Zhang', specialty: 'Psychiatry', affiliation: '', city: 'SEATTLE', state: 'WA' },
  { npi: '1528042587', name: 'David Raymond Gandara', specialty: 'Medical Oncology', affiliation: '', city: 'Sacramento', state: 'CA' },
  { npi: '1184252629', name: 'Jieying Wu', specialty: 'Medical Oncology', affiliation: '', city: 'Stony Brook', state: 'NY' },
  { npi: '1407822430', name: 'Brad Steven Kahl', specialty: 'Medical Oncology', affiliation: 'Barnes Jewish Hospital', city: 'Saint Louis', state: 'MO' },
];

// Archetypes to cycle through for additional KOLs
const archetypes: Array<'early' | 'emerging' | 'expert'> = ['emerging', 'early', 'expert'];
const spheres: Array<'global' | 'national' | 'regional'> = ['national', 'regional', 'global'];
const personas = ['Innovations Tracker', 'Practicing Evidence Advocate', 'Patient-Centric Advocate', 'Disease Awareness Driver', 'Clinical Research Enthusiast', 'Safety-Focused Clinician'];

// Well-known AML clinical research leaders and guideline authorities (by NPI)
const clinicalResearchNpis = new Set([
  '1215108303', // Elias Jabbour - MD Anderson
  '1124139738', // Roland Walter - UW
  '1225046147', // Anthony Stein - City of Hope
  '1063733343', // David Sallman - Moffitt
  '1316000771', // Courtney DiNardo - MD Anderson
  '1578658480', // Jorge Cortes - MD Anderson
  '1528036894', // Richard Stone - Dana-Farber
  '1548422900', // Xiaohui Zhang - Moffitt
  '1386625598', // Eunice Wang - Roswell Park
  '1548358476', // Amir Fathi - MGH
  '1588727093', // Wendy Stock - UChicago
  '1083707194', // Farhad Ravandi - MD Anderson
  '1598732877', // Aref Al-Kali - Mayo
  '1194887646', // Olatoyosi Odenike - UChicago
  '1083819528', // Amer Zeidan - Yale
  '1174797344', // Joshua Zeidner - UNC
  '1619182946', // Uma Borate - OSU
  '1629177944', // Gautam Borthakur - MD Anderson
  '1598864100', // Srdan Verstovsek - MD Anderson
  '1518946987', // Ayalew Tefferi - Mayo
  '1134104920', // Daniel DeAngelo - Dana-Farber
  '1417044504', // Gail Roboz - NYP/Weill Cornell
  '1407822430', // Brad Kahl - Barnes Jewish
]);

const guidelineAuthorityNpis = new Set([
  '1215108303', // Elias Jabbour
  '1316000771', // Courtney DiNardo
  '1528036894', // Richard Stone
  '1588727093', // Wendy Stock
  '1083707194', // Farhad Ravandi
  '1417044504', // Gail Roboz
  '1083819528', // Amer Zeidan
  '1518946987', // Ayalew Tefferi
  '1134104920', // Daniel DeAngelo
  '1598864100', // Srdan Verstovsek
  '1639278880', // Sergio Giralt - MSKCC
  '1245524487', // Aaron Goldberg - MSKCC
]);

// Convert additional KOLs to full KOL objects
const existingNpis = new Set(page1Kols.map(k => k.npi));
const additionalKols: KOL[] = additionalRawKols
  .filter(r => !existingNpis.has(r.npi))
  .map((r, i) => {
    const sc = toStateCode(r.state);
    const coords = getCoords(r.city, sc);
    const cats: string[] = ['kol', 'scientific'];
    if (clinicalResearchNpis.has(r.npi)) cats.push('clinical_research');
    if (guidelineAuthorityNpis.has(r.npi)) cats.push('guideline_authority');
    return {
      id: `k${36 + i}`,
      name: r.name,
      specialty: r.specialty,
      affiliation: r.affiliation || 'Independent Practice',
      city: titleCaseCity(r.city),
      state: r.state.length > 2 ? r.state : r.state,
      stateCode: sc,
      type: archetypes[i % 3],
      sphereOfInfluence: spheres[i % 3],
      indication: 'Acute Myeloid Leukemia',
      category: cats,
      publications: 20 + (i % 40) * 3,
      hIndex: 5 + (i % 15),
      trials: 2 + (i % 10),
      lat: coords[0],
      lng: coords[1],
      connections: [],
      npi: r.npi,
      persona: personas[i % 6],
      yearsOfExperience: (i * 7) % 40,
      priority: 'Priority 2',
    };
  });

// Build connections for additional KOLs (connect nearby ones)
additionalKols.forEach((kol, i) => {
  if (i > 0) kol.connections.push(additionalKols[i - 1].id);
  if (i < additionalKols.length - 1) kol.connections.push(additionalKols[i + 1].id);
  // Also connect to some page1 KOLs in same city
  const sameCity = page1Kols.filter(p => p.city.toLowerCase() === kol.city.toLowerCase());
  if (sameCity.length > 0) kol.connections.push(sameCity[0].id);
});

export const kolData: KOL[] = [...page1Kols, ...additionalKols];

export const categoryLabels: Record<string, string> = {
  kol: 'KOLs',
  thought_leader: 'Thought Leaders',
  scientific: 'Scientific Opinion Leaders',
  industry_engaged: 'Industry Engaged Leaders',
  patient_advocate: 'Patient Advocates',
  digital_opinion_leader: 'Digital Opinion Leaders',
  clinical_research: 'Principle Investigators',
  guideline_authority: 'Guideline Experts',
};

export const categoryColors: Record<string, string> = {
  kol: 'bg-primary',
  thought_leader: 'bg-kol-teal',
  scientific: 'bg-kol-emerald',
  industry_engaged: 'bg-kol-orange',
  patient_advocate: 'bg-rose-500',
  digital_opinion_leader: 'bg-kol-purple',
  clinical_research: 'bg-kol-blue',
  guideline_authority: 'bg-kol-gold',
};

export const therapyAreas = [
  { id: 'oncology', name: 'Oncology', icon: '🧬', count: kolData.length, subAreas: ['Acute Myeloid Leukemia', 'Lung Cancer', 'Colorectal Cancer', 'Prostate Cancer'] },
  { id: 'cardiology', name: 'Cardiology', icon: '❤️', count: 28, subAreas: ['Heart Failure', 'Arrhythmia', 'Coronary Disease'] },
  { id: 'neurology', name: 'Neurology', icon: '🧠', count: 22, subAreas: ["Alzheimer's", "Parkinson's", 'Multiple Sclerosis'] },
  { id: 'immunology', name: 'Immunology', icon: '🛡️', count: 19, subAreas: ['Rheumatoid Arthritis', 'Lupus', 'Psoriasis'] },
];

export const archetypeLabels: Record<string, string> = {
  early: 'Early',
  emerging: 'Emerging',
  expert: 'Expert',
};

export const archetypeColors: Record<string, string> = {
  early: 'bg-kol-gold text-foreground',
  emerging: 'bg-kol-emerald/15 text-kol-emerald',
  expert: 'bg-primary/15 text-kol-blue',
};

export const sphereLabels: Record<string, string> = {
  global: 'Global',
  national: 'National',
  regional: 'Regional',
};
