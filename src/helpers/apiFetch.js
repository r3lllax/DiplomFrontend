import config from '@/config.json'
export default async function (method, route, body = null, isBlob = false) {
  const options = {
    method: method,
    credentials: 'include',
    headers: {
      Accept: 'application/json',
    },
  }
  let token = localStorage.getItem('token')
  if (token) {
    options.headers['Authorization'] = `Bearer ${token}`
  }

  if (body) {
    if (body instanceof FormData) {
      options.body = body
    } else {
      options.headers['Content-Type'] = 'application/json'
      options.body = JSON.stringify(body)
    }
  }

  let response = await fetch(config.apiHost + `${route}`, options)
  const refreshBL = ['/refresh', '/login']
  if (response.status === 401 && !refreshBL.includes(route)) {
    const refreshResponse = await fetch(config.apiHost + `/refresh`, options)
    if (refreshResponse.status === 200) {
      let res = await refreshResponse.json()
      localStorage.setItem('accessToken', res.accessToken)
      response = await fetch(config.apiHost + `/${route}`, options)
    } else if (response.status === 401) {
      localStorage.removeItem('accessToken')
      window.location.replace('/login')
    }
  }
  let json
  if (response.status !== 204) {
    json = await response.json()
    if (json.code === undefined) {
      json.code = response.status
      json.ok = response.ok
    }
  } else {
    json = null
  }
  return json
}
