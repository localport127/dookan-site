const host = 'dookan.ca'
const origin = 'https://' + host
const key = 'c4ade8d540654e7ba5b398aca8f5a1fe'
const keyLocation = origin + '/' + key + '.txt'

async function read(url) {
  const response = await fetch(url, { redirect: 'error', signal: AbortSignal.timeout(5000) })
  if (!response.ok) throw new Error(url + ' returned ' + response.status)
  return response.text()
}

export default async function notify(request) {
  const { payload } = await request.json()
  if (payload.context !== 'production' || payload.site_id !== '102fac1a-42e9-4a00-8fd0-2af86984dc4c') return

  const [verification, xml] = await Promise.all([read(keyLocation), read(origin + '/sitemap.xml')])
  if (verification.trim() !== key) throw new Error('IndexNow verification file mismatch')
  const urls = Array.from(xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g),
    match => new URL(match[1].replaceAll('&amp;', '&')))
  if (!urls.length || urls.some(url => url.origin !== origin || url.username || url.password)) {
    throw new Error('Unexpected sitemap contents')
  }
  const urlList = [...new Set(urls.map(url => url.href))]
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
    signal: AbortSignal.timeout(10000)
  })
  console.log('IndexNow', payload.id, response.status, urlList)
  if (!response.ok) throw new Error('IndexNow returned ' + response.status)
}
