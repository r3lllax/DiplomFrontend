export async function loadLyrics(artist,track_name,loading) {
  loading.value = true
  let lyrics;
  try {
    const params = new URLSearchParams({
      track_name: track_name,
      artist_name: artist
    })

    const response = await fetch(
      `https://lrclib.net/api/search?${params}`
    )
    loading.value = false


    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`)
    }

    const data = await response.json()

    if (data.length > 0) {
      lyrics = data[0]?.syncedLyrics
    } else {
      lyrics = 'Текст не найден'
    }
  } catch (err) {
    console.error(err)
  } finally {
  }

  return lyrics
}
export function parseLrc(text) {
  return text
    ?.split('\n')
    .map(line => {
      const match = line.match(/\[(\d+):(\d+\.\d+)\](.*)/)

      if (!match) return null

      return {
        time: Number(match[1]) * 60 + Number(match[2]),
        text: match[3].trim()
      }
    })
    .filter(Boolean)
}