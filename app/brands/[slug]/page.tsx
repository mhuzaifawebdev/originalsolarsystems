import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { brandSlug, getBrandTheme, getBrandTagline } from '@/lib/brands'
import PanelArt from '@/components/home/PanelArt'

export const revalidate = 60

async function findBrand(slug: string) {
  const supabase = await createClient()
  const { data: brands } = await supabase.from('brands').select('*')
  const brand = (brands ?? []).find(b => brandSlug(b.name) === slug)
  return { supabase, brand }
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { brand } = await findBrand(slug)
  return { title: brand ? `${brand.name} – Verify Authenticity | OriginalSolars` : 'Brand not found' }
}

export default async function BrandDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const { supabase, brand } = await findBrand(slug)
  if (!brand) notFound()

  const theme = getBrandTheme(brand.name, brand.theme_color)

  const { data: products } = await supabase
    .from('products')
    .select('product_name, wattage, level')
    .eq('brand_id', brand.id)
    .limit(500)

  // Group registered products into distinct models
  const models = new Map<string, { name: string; wattage: string; level: string; count: number }>()
  for (const p of products ?? []) {
    const key = `${p.product_name}|${p.wattage}|${p.level}`
    const m = models.get(key)
    if (m) m.count++
    else models.set(key, { name: p.product_name, wattage: p.wattage, level: p.level, count: 1 })
  }
  const modelList = [...models.values()].sort((a, b) => b.count - a.count)

  const verifyHref = `/verify?brand=${encodeURIComponent(brand.name)}`

  return (
    <div className="min-h-screen" style={{ background: theme.wash }}>
      <nav className="fixed top-0 inset-x-0 z-50 border-b border-gray-100" style={{ background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(16px)' }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between gap-3">
          <Link href="/" className="font-black text-gray-900 tracking-tight text-sm sm:text-base">OriginalSolars</Link>
          <Link href="/#brands" className="text-sm font-bold text-gray-600 hover:text-gray-900">← All Brands</Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative overflow-hidden" style={{ paddingTop: 72, background: `linear-gradient(120deg,#ffffff 40%,${theme.wash})` }}>
        <PanelArt
          id="hero" from={theme.waveFrom} to={theme.waveTo}
          style={{ position: 'absolute', right: 0, bottom: 0, height: '100%', width: '45%', opacity: 0.95 }}
        />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-24">
          <div style={{ position: 'relative', height: 90, width: 260 }}>
            {brand.logo_url ? (
              <Image src={brand.logo_url} alt={brand.name} fill unoptimized className="object-contain object-left" />
            ) : (
              <span style={{ fontSize: 44, fontWeight: 900, color: theme.accent }}>{brand.name}</span>
            )}
          </div>
          <h1 className="mt-6 text-3xl sm:text-5xl font-black tracking-tight text-gray-900 max-w-xl leading-tight">
            {getBrandTagline(brand.name, brand.description)}
          </h1>
          <p className="mt-5 text-gray-600 text-base sm:text-lg max-w-xl leading-relaxed">{theme.about}</p>
          <Link
            href={verifyHref}
            className="mt-8 inline-flex items-center gap-2 px-8 py-4 rounded-full text-white font-bold text-sm uppercase tracking-wide transition-transform hover:scale-105"
            style={{ background: `linear-gradient(135deg,${theme.accent},${theme.accentDark})`, boxShadow: `0 12px 28px -8px ${theme.accent}aa` }}
          >
            Verify Authenticity →
          </Link>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-12">
        {/* Facts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            ['Founded', theme.founded],
            ['Headquarters', theme.hq],
            ['Registered panels', String(products?.length ?? 0)],
          ].map(([label, value]) => (
            <div key={label} className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-widest text-gray-400">{label}</p>
              <p className="mt-2 text-2xl font-black" style={{ color: theme.accent }}>{value}</p>
            </div>
          ))}
        </div>

        {/* Highlights */}
        <section>
          <h2 className="text-2xl font-black text-gray-900 mb-5">Why {brand.name}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {theme.highlights.map(h => (
              <div key={h} className="flex items-start gap-3 bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                <span className="w-7 h-7 shrink-0 rounded-full flex items-center justify-center text-white text-sm font-bold" style={{ background: theme.accent }}>✓</span>
                <span className="text-gray-700 font-medium">{h}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Registered models */}
        <section>
          <h2 className="text-2xl font-black text-gray-900 mb-5">Registered Products</h2>
          {modelList.length === 0 ? (
            <p className="text-gray-500 bg-white rounded-2xl p-6 border border-gray-100">No products registered for this brand yet.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {modelList.map(m => (
                <div key={`${m.name}${m.wattage}${m.level}`} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm">
                  <p className="font-bold text-gray-900">{m.name}</p>
                  <p className="text-sm text-gray-500 mt-1">{m.wattage} · {m.level}</p>
                  <p className="text-xs font-bold mt-3 uppercase tracking-wide" style={{ color: theme.accent }}>{m.count} registered</p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* CTA */}
        <section className="rounded-3xl p-8 sm:p-12 text-center text-white" style={{ background: `linear-gradient(135deg,${theme.accent},${theme.accentDark})` }}>
          <h2 className="text-2xl sm:text-3xl font-black">Have a {brand.name} panel?</h2>
          <p className="mt-3 opacity-90">Enter the serial number or scan the QR code to confirm it is genuine.</p>
          <Link href={verifyHref} className="mt-6 inline-block bg-white font-bold px-8 py-3.5 rounded-full" style={{ color: theme.accent }}>
            Verify Now →
          </Link>
        </section>
      </div>
    </div>
  )
}
