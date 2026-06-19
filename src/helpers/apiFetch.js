import config from '@/config.json'

let isRefreshing = false
let refreshSubscribers = []

function subscribeTokenRefresh(cb) {
  refreshSubscribers.push(cb)
}

function onRereshed(token) {
  refreshSubscribers.map((cb) => cb(token))
  refreshSubscribers = []
}

export default async function apiFetch(method, route, body = null, isBlob = false) {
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

  if (route === '/refresh' && isRefreshing) {
    const newToken = await new Promise((resolve) => subscribeTokenRefresh(resolve))
    return { code: 200, accessToken: newToken, ok: true }
  }

  if (route === '/refresh') {
    isRefreshing = true
  }

  let response = await fetch(config.apiHost + `${route}`, options)
  const refreshBL = ['/refresh', '/login']

  if (response.status === 401 && !refreshBL.includes(route)) {
    if (isRefreshing) {
      const newToken = await new Promise((resolve) => subscribeTokenRefresh(resolve))
      options.headers['Authorization'] = `Bearer ${newToken}`
      response = await fetch(config.apiHost + `${route}`, options)
    } else {
      isRefreshing = true
      try {
	const refreshResponse = await fetch(config.apiHost + `/refresh`, {
      	 method: 'GET',
      	 credentials: 'include'
    	})
        if (refreshResponse.status === 200) {
          let res = await refreshResponse.json()
          localStorage.setItem('token', res.accessToken)
          isRefreshing = false
          onRereshed(res.accessToken)
          options.headers['Authorization'] = `Bearer ${res.accessToken}`
          response = await fetch(config.apiHost + `${route}`, options)
        } else {
          isRefreshing = false
          localStorage.removeItem('token')
          window.location.replace('/login')
          return null
        }
      } catch (err) {
        isRefreshing = false
        return null
      }
    }
  }

  // Если это был прямой вызов /refresh от хука, и сеть вернула 200
  if (route === '/refresh' && response.status === 200) {
    const clonedResponse = response.clone()
    let res = await clonedResponse.json()
    localStorage.setItem('token', res.accessToken) // ФИКС: Обязательно сохраняем в память!
    isRefreshing = false
    onRereshed(res.accessToken)
    return { code: 200, accessToken: res.accessToken, ok: true }
  } else if (route === '/refresh') {
    isRefreshing = false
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

