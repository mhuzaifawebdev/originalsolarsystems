'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { normalizeSerial } from '@/lib/utils'
import { requiredFieldsFor, emptyToNull, OPTIONAL_FIELDS, FIELD_META, type FieldKey } from '@/lib/product-fields'

interface Brand { id: string; name: string; required_fields: string[] | null }
interface Pallet { id: string; name: string }

export default function NewProductPage() {
  const router = useRouter()
  const supabase = createClient()
  const [brands, setBrands] = useState<Brand[]>([])
  const [pallets, setPallets] = useState<Pallet[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const [form, setForm] = useState({
    serial_number: '',
    brand_id: '',
    pallet_id: '',
    product_name: '',
    sales_destination: '',
    importer_name: '',
    level: '',
    wattage: '',
    result: '',
    grade: '',
  })

  useEffect(() => {
    ;(async () => {
      // Falls back to plain brands if the required_fields column hasn't been added yet
      let { data, error } = await supabase.from('brands').select('id, name, required_fields').order('name')
      if (error) ({ data } = await supabase.from('brands').select('id, name').order('name') as any)
      if (data) setBrands((data as any[]).map(b => ({ required_fields: null, ...b })) as Brand[])
    })()
  }, [])

  useEffect(() => {
    if (!form.brand_id) { setPallets([]); set('pallet_id', ''); return }
    supabase
      .from('pallets')
      .select('id, name')
      .eq('brand_id', form.brand_id)
      .order('name')
      .then(({ data }) => {
        if (data) setPallets(data)
      })
  }, [form.brand_id])

  const set = (key: string, value: string) => setForm(f => ({ ...f, [key]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)

    const { data: { user } } = await supabase.auth.getUser()

    const { data, error: insertError } = await supabase
      .from('products')
      .insert({
        ...emptyToNull(form, OPTIONAL_FIELDS),
        serial_number: normalizeSerial(form.serial_number),
        pallet_id: form.pallet_id || null,
        created_by: user?.id,
      })
      .select('id')
      .single()

    if (insertError) {
      setError(insertError.message)
      setLoading(false)
    } else {
      router.push(`/admin/products/${data.id}`)
    }
  }

  // Brand defaults, then per-product overrides set with the toggles below
  const [overrides, setOverrides] = useState<Partial<Record<FieldKey, boolean>>>({})
  useEffect(() => { setOverrides({}) }, [form.brand_id])
  const brandRequired = requiredFieldsFor(brands.find(b => b.id === form.brand_id)?.required_fields)
  const star = (k: FieldKey) => !OPTIONAL_FIELDS.includes(k) || (overrides[k] ?? brandRequired.has(k))
  const Label = ({ k }: { k: FieldKey }) => {
    const toggleable = OPTIONAL_FIELDS.includes(k)
    const on = star(k)
    return (
      <div className="flex items-center justify-between mb-1">
        <label className="block text-sm font-medium text-gray-700">
          {FIELD_META[k].label}{on && ' *'}
        </label>
        {toggleable ? (
          <button
            type="button"
            role="switch"
            aria-checked={on}
            onClick={() => setOverrides(o => ({ ...o, [k]: !on }))}
            className="flex items-center gap-2 text-xs font-semibold text-gray-500"
          >
            <span className={on ? 'text-blue-600' : 'text-gray-400'}>{on ? 'Required' : 'Optional'}</span>
            <span className={`relative inline-block w-9 h-5 rounded-full transition-colors ${on ? 'bg-blue-600' : 'bg-gray-300'}`}>
              <span className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform ${on ? 'translate-x-4' : ''}`} />
            </span>
          </button>
        ) : (
          <span className="text-[11px] font-semibold text-gray-400 uppercase tracking-wide">Always required</span>
        )}
      </div>
    )
  }
  const optionalText: FieldKey[] = ['sales_destination', 'importer_name', 'level']
  const inputCls = 'w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500'

  return (
    <div className="p-4 sm:p-8 max-w-2xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Add New Product</h1>
        <p className="text-gray-500 text-sm mt-1">Fill in the product details — a barcode and QR code will be generated automatically</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
        {error && <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3">{error}</div>}

        {/* Serial Number */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Serial Number *</label>
          <input
            type="text"
            value={form.serial_number}
            onChange={e => set('serial_number', e.target.value.trim().toUpperCase())}
            required
            autoFocus
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 bg-white font-mono placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase"
            placeholder="e.g. SOL-2024-AB01"
          />
        </div>

        {/* Brand */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Brand *</label>
          <select
            value={form.brand_id}
            onChange={e => set('brand_id', e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select brand...</option>
            {brands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </div>

        {/* Pallet */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Pallet
            <span className="ml-1.5 text-xs text-gray-400 font-normal">(optional)</span>
          </label>
          <select
            value={form.pallet_id}
            onChange={e => set('pallet_id', e.target.value)}
            disabled={!form.brand_id}
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <option value="">{form.brand_id ? 'No pallet (assign later)' : 'Select a brand first…'}</option>
            {pallets.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
          {form.brand_id && pallets.length === 0 && (
            <p className="mt-1.5 text-xs text-amber-600">
              No pallets for this brand yet.{' '}
              <a href="/admin/pallets" className="underline font-semibold">Create one →</a>
            </p>
          )}
        </div>

        {/* Core fields (required for every product) */}
        {(['product_name', 'wattage'] as FieldKey[]).map(k => (
          <div key={k}>
            <Label k={k} />
            <input type="text" value={(form as any)[k]} onChange={e => set(k, e.target.value)} required
              className={inputCls} placeholder={FIELD_META[k].placeholder} />
          </div>
        ))}

        {/* Grade */}
        <div>
          <Label k="grade" />
          <select
            value={form.grade}
            onChange={e => set('grade', e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm text-gray-900 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Select grade...</option>
            <option value="A Grade">A Grade</option>
            <option value="B Grade">B Grade</option>
            <option value="C Grade">C Grade</option>
          </select>
        </div>

        {/* Flexible fields: toggle required/optional for this product (defaults come from the brand) */}
        {optionalText.map(k => (
          <div key={k}>
            <Label k={k} />
            <input type="text" value={(form as any)[k]} onChange={e => set(k, e.target.value)} required={star(k)}
              className={inputCls} placeholder={FIELD_META[k].placeholder} />
          </div>
        ))}

        <div>
          <Label k="result" />
          <select value={form.result} onChange={e => set('result', e.target.value)} required={star('result')}
            className={inputCls}>
            <option value="">Not specified</option>
            <option value="PASS">PASS</option>
            <option value="FAIL">FAIL</option>
          </select>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold py-2.5 px-8 rounded-lg text-sm transition-colors"
          >
            {loading ? 'Saving...' : 'Save & Generate Codes'}
          </button>
          <button
            type="button"
            onClick={() => router.back()}
            className="bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 font-semibold py-2.5 px-6 rounded-lg text-sm transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  )
}
