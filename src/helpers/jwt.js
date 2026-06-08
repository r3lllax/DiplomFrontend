export function parseJwt(token) {
  let jsonPayload
  try {
    const splitedData = token.split('.')
    if (splitedData.length !== 3) {
      return null
    }
    const b64url = splitedData[1]
    const base64 = b64url.replace(/-/g, '+').replace(/_/g, '/')

    jsonPayload = decodeURIComponent(
      window
        .atob(base64)
        .split('')
        .map(function (c) {
          return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)
        })
        .join(''),
    )
  } catch (e) {
    return null
  }

  return JSON.parse(jsonPayload)
}
