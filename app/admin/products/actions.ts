'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { emptyToNull, OPTIONAL_FIELDS } from '@/lib/product-fields'
import { normalizeSerial } from '@/lib/utils'

export async function deleteProduct(id: string) {
  const { createClient: createServiceClient } = await import('@supabase/supabase-js')
  const supabase = createServiceClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
  const { error } = await supabase.from('products').delete().eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/admin/products')
  revalidatePath('/admin')
}

export async function updateProduct(id: string, data: {
  product_name: string
  serial_number: string
  wattage: string
  result: string
  grade: string
  sales_destination: string
  importer_name: string
  level: string
  brand_id: string
}) {
  const supabase = await createClient()
  const { error } = await supabase.from('products').update(emptyToNull(data, OPTIONAL_FIELDS)).eq('id', id)
  if (error) throw new Error(error.message)
  revalidatePath('/admin/products')
  revalidatePath(`/admin/products/${id}`)
  revalidatePath('/admin')
}

export async function createProduct(
  form: Record<string, string>
): Promise<{ id: string } | { error: string }> {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Your session has expired. Please log in again.' }

  const { data, error } = await supabase
    .from('products')
    .insert({
      ...emptyToNull(form, OPTIONAL_FIELDS),
      serial_number: normalizeSerial(form.serial_number),
      pallet_id: form.pallet_id || null,
      created_by: user.id,
    })
    .select('id')
    .single()

  if (error) return { error: error.message }
  revalidatePath('/admin/products')
  revalidatePath('/admin')
  return { id: data.id }
}
