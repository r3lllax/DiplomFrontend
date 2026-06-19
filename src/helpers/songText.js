// Функция проверяет, изменен ли темп трека
function checkSpeedModification(name) {
  return /(slowed|speed\s*up|reverb|nightcore|daycore)/i.test(name);
}

// Мягкая очистка только для поиска plain-текста
function cleanTrackName(name) {
  const garbageRegex = /[\(\[][^]*?(slowed|speed\s*up|reverb|nightcore|hardstyle|hardtekk|daycore|remix|official|audio|video|prod)[\)\]]/gi;
  let cleaned = name.replace(garbageRegex, '');
  return cleaned.replace(/\s+/g, ' ').trim() || name;
}

export async function loadLyrics(artist, track_name, loading) {
  loading.value = true;
  let lyrics;

  const isModified = checkSpeedModification(track_name);

  try {
    const originalParams = new URLSearchParams({ track_name, artist_name: artist });
    const response = await fetch(`https://lrclib.net/api/search?${originalParams}`);
    
    if (response.ok) {
      const data = await response.json();
      if (data.length > 0) {
        lyrics = data[0]?.syncedLyrics || data[0]?.plainLyrics;
      }
    }

    if (!lyrics) {
      const cleanName = cleanTrackName(track_name);
      const cleanParams = new URLSearchParams({ track_name: cleanName, artist_name: artist });
      const responseClean = await fetch(`https://lrclib.net/api/search?${cleanParams}`);
      
      if (responseClean.ok) {
        const dataClean = await responseClean.json();
        if (dataClean.length > 0) {
          if (isModified) {
            lyrics = dataClean[0]?.plainLyrics || 'Синхронизированный текст недоступен';
          } else {
            lyrics = dataClean[0]?.syncedLyrics || dataClean[0]?.plainLyrics;
          }
        }
      }
    }

    if (!lyrics) {
      lyrics = 'Текст не найден';
    }

  } catch (err) {
    console.error(err);
    lyrics = 'Текст не найден (Ошибка сети)';
  } finally {
    loading.value = false;
  }

  return lyrics;
}

export function parseLrc(text) {
  if (!text) return []

  const hasTimestamps = /\[\d+:\d+\.\d+\]/.test(text)

  if (!hasTimestamps) {
    return text
      .split('\n')
      .map(line => ({
        time: null,
        text: line.trim()
      }))
      .filter(line => line.text.length > 0)
  }

  return text
    .split('\n')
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
