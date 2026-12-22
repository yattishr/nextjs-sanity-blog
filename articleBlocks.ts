export function tableRows(text = '') {
  const lines = text.split(/\r?\n/).filter(line => line.trim())
  const separator = lines[0]?.includes('\t') ? '\t' : '|'
  return lines.map(line => line.split(separator).map(cell => cell.trim()))
}

export function videoEmbed(link?: string) {
  if (!link || !URL.canParse(link)) return
  const url = new URL(link)
  if (url.protocol !== 'https:') return
  const host = url.hostname.replace(/^(www|m)\./, '')
  const [, first, second] = url.pathname.split('/')
  if (host === 'vimeo.com' && /^\d+$/.test(first)) {
    return 'https://player.vimeo.com/video/' + first
  }
  let id
  if (host === 'youtu.be') id = first
  if (host === 'youtube.com') {
    if (first === 'watch') id = url.searchParams.get('v')
    if (['shorts', 'embed', 'live'].includes(first)) id = second
  }
  if (id && /^[\w-]{11}$/.test(id)) return 'https://www.youtube-nocookie.com/embed/' + id
}
