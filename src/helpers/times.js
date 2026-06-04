import { numToWord } from '@/helpers/numbers.js'

export function secondsToHms(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  totalSeconds %= 3600
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  const formattedHours = String(hours).padStart(2, '0')
  const formattedMinutes = String(minutes).padStart(2, '0')
  const formattedSeconds = String(seconds).padStart(2, '0')

  const hoursWord = numToWord(hours,['час','часа','часов'])
  const minutesWord = numToWord(minutes,['минута','минуты','минут'])
  const secondsWord = numToWord(seconds,['секунда','секунды','секунд'])

  let str = `${hours>0?hours + " " +hoursWord:""} ${minutes>0 && hours===0? minutes+ " " +minutesWord:""} ${seconds} ${secondsWord}`

  return str
}
export function secondsToMS(totalSeconds) {
  const hours = Math.floor(totalSeconds / 3600);
  totalSeconds %= 3600
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60
  return `${minutes}:${seconds}`
}