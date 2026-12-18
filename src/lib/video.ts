/**
 * Convierte el enlace que pega el profesional en algo que se puede incrustar.
 * Acepta YouTube (watch, youtu.be, shorts, embed), Vimeo y archivos .mp4/.webm directos por https.
 */
export type VideoSource = { kind: 'iframe'; src: string } | { kind: 'file'; src: string }

export function parseVideo(raw: string): VideoSource | null {
  let u: URL
  try {
    u = new URL(raw.trim())
  } catch {
    return null
  }
  if (u.protocol !== 'https:') return null
  const host = u.hostname.replace(/^(www\.|m\.)/, '')

  if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const id = u.searchParams.get('v') ?? u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]{6,})/)?.[1]
    return id && /^[\w-]{6,}$/.test(id) ? { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${id}?rel=0` } : null
  }
  if (host === 'youtu.be') {
    const id = u.pathname.slice(1).split('/')[0]
    return /^[\w-]{6,}$/.test(id) ? { kind: 'iframe', src: `https://www.youtube-nocookie.com/embed/${id}?rel=0` } : null
  }
  if (host === 'vimeo.com' || host === 'player.vimeo.com') {
    const id = u.pathname.match(/(\d{6,})/)?.[1]
    return id ? { kind: 'iframe', src: `https://player.vimeo.com/video/${id}?dnt=1` } : null
  }
  if (/\.(mp4|webm)$/i.test(u.pathname)) return { kind: 'file', src: u.href }
  return null
}
