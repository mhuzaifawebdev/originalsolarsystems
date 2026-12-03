'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import AnimateOnScroll from './AnimateOnScroll'
import PanelArt from './PanelArt'
import { getBrandTheme, getBrandTagline } from '@/lib/brands'

interface Brand {
  id: string
  name: string
  logo_url: string | null
  description?: string | null
  theme_color?: string | null
}

function BrandCard({ brand, index }: { brand: Brand; index: number }) {
  const theme = getBrandTheme(brand.name, brand.theme_color)
  const [hovered, setHovered] = useState(false)

  return (
    <AnimateOnScroll delay={index * 80}>
      <Link
        href={`/verify?brand=${encodeURIComponent(brand.name)}`}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          position: 'relative', display: 'block', overflow: 'hidden', minHeight: 230,
          borderRadius: 28, background: `linear-gradient(120deg,#ffffff 45%,${theme.wash} 100%)`,
          border: '1px solid rgba(15,23,42,0.06)',
          boxShadow: hovered ? `0 24px 50px -14px ${theme.accent}55` : '0 10px 30px -12px rgba(15,23,42,0.18)',
          transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
          transition: 'all 0.35s cubic-bezier(0.34,1.56,0.64,1)',
        }}
      >
        <PanelArt
          id={`${brand.id}`} from={theme.waveFrom} to={theme.waveTo}
          style={{ position: 'absolute', right: 0, bottom: 0, height: '100%', width: '55%' }}
        />

        <div style={{ position: 'relative', padding: '24px 28px', display: 'flex', flexDirection: 'column', height: '100%', minHeight: 230 }}>
          <div style={{ height: 70, position: 'relative', width: 200 }}>
            {brand.logo_url ? (
              <Image src={brand.logo_url} alt={brand.name} fill unoptimized className="object-contain object-left" />
            ) : (
              <span style={{ fontSize: 30, fontWeight: 900, color: theme.accent, letterSpacing: '-0.02em' }}>{brand.name}</span>
            )}
          </div>

          <p style={{ marginTop: 14, maxWidth: '58%', fontSize: 15, lineHeight: 1.35, color: '#1f2937' }}>
            {getBrandTagline(brand.name, brand.description)}
          </p>

          <div style={{ marginTop: 'auto', paddingTop: 20, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{
              display: 'inline-flex', alignItems: 'center', gap: 6, padding: '12px 26px', borderRadius: 999,
              background: `linear-gradient(135deg,${theme.accent},${theme.accentDark})`, color: '#fff',
              fontSize: 13, fontWeight: 700, letterSpacing: '0.03em', textTransform: 'uppercase',
              boxShadow: `0 8px 18px -6px ${theme.accent}99`,
            }}>
              Verify Authenticity →
            </span>
            <span style={{
              width: 52, height: 52, borderRadius: '50%', background: '#fff', flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 6px 16px rgba(0,0,0,0.18)',
              transform: hovered ? 'scale(1.1)' : 'scale(1)', transition: 'transform 0.3s ease',
            }}>
              <svg width="22" height="22" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke={theme.accent}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </AnimateOnScroll>
  )
}

export default function BrandsGrid({ brands }: { brands: Brand[] }) {
  if (!brands || brands.length === 0) {
    return (
      <div className="text-center py-24">
        <div style={{
          width: 80, height: 80, borderRadius: 24, margin: '0 auto 20px',
          background: 'rgba(99,102,241,0.08)', border: '1px solid rgba(99,102,241,0.15)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36,
        }}>
          📦
        </div>
        <p style={{ color: '#6b7280', fontWeight: 600 }}>No brands registered yet.</p>
        <p style={{ color: '#9ca3af', fontSize: 14, marginTop: 6 }}>Add brands from the admin panel.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
      {brands.map((brand, i) => (
        <BrandCard key={brand.id} brand={brand} index={i} />
      ))}
    </div>
  )
}
