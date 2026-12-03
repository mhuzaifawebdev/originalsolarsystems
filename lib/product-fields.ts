// Which product inputs are mandatory vs optional.
// Core fields apply to EVERY product. Everything else is optional unless the brand's
// admin settings mark it as required.

export type FieldKey =
  | 'serial_number' | 'product_name' | 'wattage' | 'grade'
  | 'sales_destination' | 'importer_name' | 'level' | 'result'

export const CORE_FIELDS: FieldKey[] = ['serial_number', 'product_name', 'wattage', 'grade']
export const OPTIONAL_FIELDS: FieldKey[] = ['sales_destination', 'importer_name', 'level', 'result']

export const FIELD_META: Record<FieldKey, { label: string; placeholder?: string }> = {
  serial_number:     { label: 'Serial Number', placeholder: 'e.g. SOL-2024-AB01' },
  product_name:      { label: 'Product Name', placeholder: 'e.g. Solar Panel 400W' },
  wattage:           { label: 'Wattage', placeholder: 'e.g. 400W' },
  grade:             { label: 'Grade' },
  sales_destination: { label: 'Sales Destination', placeholder: 'e.g. Pakistan' },
  importer_name:     { label: 'Importer Name', placeholder: 'e.g. ABC Imports Ltd' },
  level:             { label: 'Level', placeholder: 'e.g. Tier 1' },
  result:            { label: 'Result' },
}

// Each brand stores its own list of extra-required optional fields (brands.required_fields).
export function requiredFieldsFor(extra?: string[] | null): Set<FieldKey> {
  const req = new Set<FieldKey>(CORE_FIELDS)
  for (const k of extra ?? []) if ((OPTIONAL_FIELDS as string[]).includes(k)) req.add(k as FieldKey)
  return req
}

/** Empty strings become null so optional columns stay clean. */
export function emptyToNull<T extends Record<string, unknown>>(obj: T, keys: FieldKey[]): T {
  const out: Record<string, unknown> = { ...obj }
  for (const k of keys) if (typeof out[k] === 'string' && !(out[k] as string).trim()) out[k] = null
  return out as T
}
