import { numToWord } from '@/helpers/numbers.js'

export function secondsToHms(totalSeconds, pocket = false) {
  const hours = Math.floor(totalSeconds / 3600)
  totalSeconds %= 3600
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  const formattedHours = String(hours).padStart(2, '0')
  const formattedMinutes = String(minutes).padStart(2, '0')
  const formattedSeconds = String(seconds).padStart(2, '0')

  const hoursWord = numToWord(hours, ['час', 'часа', 'часов'])
  const minutesWord = numToWord(minutes, ['минута', 'минуты', 'минут'])
  const secondsWord = numToWord(seconds, ['секунда', 'секунды', 'секунд'])
  let str
  if (pocket) {
    str = `${hours > 0 ? hours + 'ч' : ''} ${minutes > 0 ? minutes + 'м' : ''} ${seconds > 0 ? seconds + 'с' : '0'}`
  }
  else {
    str = `${hours > 0 ? hours + ' ' + hoursWord : ''} ${minutes > 0 && hours === 0 ? minutes + ' ' + minutesWord : ''} ${seconds} ${secondsWord}`
  }
  if (isNaN(seconds)) {
    str = 'Нет продолжительности'
  }
  return str
}
export function secondsToMS(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600)
  totalSeconds %= 3600
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds}`
}

export function convertDateTimeToLocal(originalDate) {
  const date = new Date(originalDate)
  return `${date.toLocaleDateString()} - ${date.toLocaleTimeString()}`
}

export function formatContrastSince(date) {
  const monthsGenitive = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
  ];

  let d = date;
  if (typeof date === 'string') {
    d = new Date(date);
  }
  if (!(d instanceof Date) || isNaN(d)) {
    return '';
  }

  const month = monthsGenitive[d.getUTCMonth()];
  const year = d.getUTCFullYear();
  return `На Contrast с ${month} ${year}`;
}