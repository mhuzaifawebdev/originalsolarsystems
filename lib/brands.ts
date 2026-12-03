export interface BrandTheme {
  key: string
  match: string[]
  tagline: string
  about: string
  accent: string       // buttons / text
  accentDark: string
  wash: string         // soft tint
  waveFrom: string
  waveTo: string
  founded: string
  hq: string
  highlights: string[]
}

export const BRAND_THEMES: BrandTheme[] = [
  {
    key: 'canadian',
    match: ['canadian'],
    tagline: 'Trusted Canadian Solar genuine product authentication hub',
    about:
      'Canadian Solar is one of the world’s largest solar module manufacturers, known for bankable, high-efficiency panels. Use this hub to confirm that your panel is a genuine Canadian Solar product.',
    accent: '#d91920', accentDark: '#a50f15', wash: '#fff1f1',
    waveFrom: '#ff6b6b', waveTo: '#d91920',
    founded: '2001', hq: 'Ontario, Canada',
    highlights: ['High-efficiency TOPCon & HiKu modules', 'Tier-1 bankable manufacturer', 'Linear performance warranty', 'Global quality certifications'],
  },
  {
    key: 'jasolar',
    match: ['ja solar', 'jasolar', 'ja-solar'],
    tagline: 'JA Solar official panel authenticity assurance network',
    about:
      'JA Solar produces high-performance PV modules used in utility, commercial and residential projects worldwide. Verify your serial number to make sure the panel came through authorized channels.',
    accent: '#0b4fc2', accentDark: '#093a91', wash: '#eff5ff',
    waveFrom: '#6aa8ff', waveTo: '#0b4fc2',
    founded: '2005', hq: 'Shanghai, China',
    highlights: ['DeepBlue n-type TOPCon series', 'Low-LID, low-degradation cells', 'Strong bifacial gain', '30-year performance warranty'],
  },
  {
    key: 'longi',
    match: ['longi'],
    tagline: 'LONGi certified solar panel traceability and validation center',
    about:
      'LONGi is a global leader in monocrystalline silicon technology with its Hi-MO series. Check traceability and validity of every LONGi panel supplied in Pakistan.',
    accent: '#e1001a', accentDark: '#a80013', wash: '#fff1f2',
    waveFrom: '#ff5a5f', waveTo: '#e1001a',
    founded: '2000', hq: 'Xi’an, China',
    highlights: ['Hi-MO monocrystalline modules', 'Industry-leading cell efficiency', 'Full serial-level traceability', 'Authorized Pakistan distribution'],
  },
  {
    key: 'renesola',
    match: ['renesola', 'renesola'],
    tagline: 'ReneSola quality-verified solar product certification system',
    about:
      'ReneSola delivers reliable solar modules backed by strict quality control. Use this system to certify that your panel is a genuine, quality-verified ReneSola product.',
    accent: '#1e8a2f', accentDark: '#146320', wash: '#f0faf1',
    waveFrom: '#8fd17a', waveTo: '#1e8a2f',
    founded: '2005', hq: 'Stamford, USA',
    highlights: ['Rigorous multi-stage quality checks', 'Reliable mono PERC modules', 'Product certification records', 'Trusted worldwide distribution'],
  },
  {
    key: 'jinko',
    match: ['jinko'],
    tagline: 'Authorized Jinko Solar genuine panel legitimacy verification',
    about:
      'Jinko Solar is among the top PV module shippers globally with its Tiger Neo series. Verify that your panel is a legitimate Jinko Solar product before installation.',
    accent: '#2e9e2f', accentDark: '#1d7420', wash: '#f1faf0',
    waveFrom: '#9bd96a', waveTo: '#2e9e2f',
    founded: '2006', hq: 'Shangrao, China',
    highlights: ['Tiger Neo n-type TOPCon modules', 'Top-3 global module shipments', 'High bifacial power output', 'Extended product & power warranty'],
  },
  {
    key: 'aiko',
    match: ['aiko'],
    tagline: 'AIKO certified solar panel authenticity and product verification center',
    about:
      'AIKO is known for its ABC (All Back Contact) module technology, delivering high efficiency and a clean, all-black look. Verify your serial number to confirm your AIKO panel is genuine.',
    accent: '#ea580c', accentDark: '#c2410c', wash: '#fff4ec',
    waveFrom: '#fdba74', waveTo: '#ea580c',
    founded: '2009', hq: 'Foshan, China',
    highlights: ['ABC back-contact cell technology', 'High efficiency, low shading loss', 'Premium all-black aesthetics', 'Strong long-term power warranty'],
  },
  {
    key: 'astronergy',
    match: ['astronergy'],
    tagline: 'Astronergy official panel authenticity and quality assurance hub',
    about:
      'Astronergy, a CHINT Group company, manufactures reliable PV modules for residential, commercial and utility use. Check your panel here to confirm it is a genuine Astronergy product.',
    accent: '#2f8f3a', accentDark: '#1f6a28', wash: '#f0faf1',
    waveFrom: '#fdba74', waveTo: '#2f8f3a',
    founded: '2006', hq: 'Hangzhou, China',
    highlights: ['ASTRO N-type TOPCon modules', 'Backed by CHINT Group', 'Strict multi-stage quality control', 'Global certifications and warranty'],
  },
]

const DEFAULT_THEME: BrandTheme = {
  key: 'default',
  match: [],
  tagline: 'certified solar panel verification system',
  about: 'Verify the authenticity of this manufacturer’s solar panels using the serial number or QR code on your product.',
  accent: '#4f46e5', accentDark: '#3730a3', wash: '#f1f2ff',
  waveFrom: '#a5b4fc', waveTo: '#4f46e5',
  founded: '—', hq: '—',
  highlights: ['Serial-level verification', 'QR and barcode scanning', 'Instant authenticity result'],
}

// Distinct fallback colors so brands without a custom theme don't all look identical.
const FALLBACKS: Pick<BrandTheme, 'accent' | 'accentDark' | 'wash' | 'waveFrom' | 'waveTo'>[] = [
  { accent: '#0d9488', accentDark: '#0f766e', wash: '#effcf9', waveFrom: '#5eead4', waveTo: '#0d9488' },
  { accent: '#7c3aed', accentDark: '#5b21b6', wash: '#f6f1ff', waveFrom: '#c4b5fd', waveTo: '#7c3aed' },
  { accent: '#db2777', accentDark: '#9d174d', wash: '#fff0f7', waveFrom: '#f9a8d4', waveTo: '#db2777' },
  { accent: '#0284c7', accentDark: '#075985', wash: '#eff9ff', waveFrom: '#7dd3fc', waveTo: '#0284c7' },
  { accent: '#ca8a04', accentDark: '#854d0e', wash: '#fefbea', waveFrom: '#fde047', waveTo: '#ca8a04' },
]

function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '')
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]
}
function mix(hex: string, to: number, amt: number): string {
  const c = hexToRgb(hex).map(x => Math.round(x + (to - x) * amt))
  return '#' + c.map(x => x.toString(16).padStart(2, '0')).join('')
}

/** Build every card/page color from a single brand color. */
export function themeFromColor(hex: string): Pick<BrandTheme, 'accent' | 'accentDark' | 'wash' | 'waveFrom' | 'waveTo'> {
  return {
    accent: hex,
    accentDark: mix(hex, 0, 0.3),
    wash: mix(hex, 255, 0.94),
    waveFrom: mix(hex, 255, 0.55),
    waveTo: hex,
  }
}

export function getBrandTheme(name: string, themeColor?: string | null): BrandTheme {
  const n = name.toLowerCase().trim()
  const found = BRAND_THEMES.find(t => t.match.some(m => n.includes(m)))
  if (themeColor && /^#[0-9a-f]{6}$/i.test(themeColor)) {
    return { ...(found ?? DEFAULT_THEME), ...themeFromColor(themeColor) }
  }
  if (found) return found
  let h = 0
  for (const c of n) h = (h * 31 + c.charCodeAt(0)) >>> 0
  return { ...DEFAULT_THEME, ...FALLBACKS[h % FALLBACKS.length] }
}

export function getBrandTagline(name: string, description?: string | null): string {
  if (description) return description
  const t = getBrandTheme(name)
  return t.key === 'default' ? `${name} ${t.tagline}` : t.tagline
}

export function brandSlug(name: string): string {
  return name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '')
}
