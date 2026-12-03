// Pick a brand's dominant "colorful" color from a logo file (runs in the browser).
export async function dominantColorFromFile(file: File): Promise<string | null> {
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((res, rej) => {
      const i = new Image()
      i.onload = () => res(i)
      i.onerror = rej
      i.src = url
    })
    const size = 64
    const canvas = document.createElement('canvas')
    canvas.width = size
    canvas.height = size
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return null
    ctx.drawImage(img, 0, 0, size, size)
    const { data } = ctx.getImageData(0, 0, size, size)

    // Bucket by hue (24 buckets), weighting saturated pixels; skip near-white/black/grey.
    const buckets = Array.from({ length: 24 }, () => ({ w: 0, r: 0, g: 0, b: 0 }))
    for (let i = 0; i < data.length; i += 4) {
      const r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3]
      if (a < 128) continue
      const max = Math.max(r, g, b), min = Math.min(r, g, b)
      const l = (max + min) / 510
      const d = (max - min) / 255
      const sat = d === 0 ? 0 : d / (1 - Math.abs(2 * l - 1))
      if (l > 0.9 || l < 0.12 || sat < 0.3) continue
      let h = 0
      const dd = max - min
      if (dd !== 0) {
        if (max === r) h = ((g - b) / dd) % 6
        else if (max === g) h = (b - r) / dd + 2
        else h = (r - g) / dd + 4
        h = (h * 60 + 360) % 360
      }
      const bk = buckets[Math.floor(h / 15) % 24]
      bk.w += sat
      bk.r += r * sat
      bk.g += g * sat
      bk.b += b * sat
    }
    const best = buckets.reduce((a, b) => (b.w > a.w ? b : a))
    if (best.w === 0) return null
    const hex = (v: number) => Math.round(v / best.w).toString(16).padStart(2, '0')
    return `#${hex(best.r)}${hex(best.g)}${hex(best.b)}`
  } catch {
    return null
  } finally {
    URL.revokeObjectURL(url)
  }
}
