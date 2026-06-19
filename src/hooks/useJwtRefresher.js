import { ref, watch, onUnmounted } from 'vue'
import { parseJwt } from '@/helpers/jwt.js'
import apiFetch from '@/helpers/apiFetch.js'

export default function useJwtRefresher(token, setToken) {
  const payload = ref(null)
  const isValid = ref(false)
  let refreshTimer = null
  let isRefreshing = false

  const REFRESH_THRESHOLD = 60
  const MAX_RETRIES = 2
  let retryCount = 0

  const validateToken = () => {
    if (!token.value) {
      payload.value = null
      isValid.value = false
      return false
    }
    const decoded = parseJwt(token.value)
    if (!decoded?.exp) {
      payload.value = null
      isValid.value = false
      return false
    }
    payload.value = decoded
    isValid.value = true
    return true
  }

  const getSecondsUntilRefresh = () => {
    if (!payload.value?.exp) return 0
    const now = Math.floor(Date.now() / 1000)
    const refreshAt = payload.value.exp - REFRESH_THRESHOLD
    return Math.max(0, refreshAt - now)
  }

  const scheduleRefresh = () => {
    if (refreshTimer) clearTimeout(refreshTimer)
    if (!isValid.value) return

    const seconds = getSecondsUntilRefresh()
    if (seconds <= 0) {
      // ИСПРАВЛЕНО: Если токен уже просрочен (например, после долгой паузы),
      // мы ничего не делаем. apiFetch обновит его автоматически при запросе данных,
      // а сработавший следом watch(token) заведет этот таймер заново.
      return
    } else {
      refreshTimer = setTimeout(() => {
        refreshToken()
      }, seconds * 1000)
    }
  }

  const refreshToken = async () => {
    if (isRefreshing) return
    isRefreshing = true

    try {
      const response = await apiFetch('GET', '/refresh')
      if (response?.code === 200 && response.accessToken) {
        setToken(response.accessToken)
        retryCount = 0
      } else {
        throw new Error('Invalid refresh response')
      }
    } catch (error) {
      console.error('Refresh failed:', error)
      if (retryCount < MAX_RETRIES) {
        retryCount++
        setTimeout(
          () => {
            refreshToken()
          },
          1000 * Math.pow(2, retryCount),
        )
      } else {
        isValid.value = false
        setToken(null)
      }
    } finally {
      isRefreshing = false
    }
  }

  const stopRefresher = () => {
    if (refreshTimer) {
      clearTimeout(refreshTimer)
      refreshTimer = null
    }
  }

  watch(
    token,
    (newToken) => {
      stopRefresher()
      if (!newToken) {
        isValid.value = false
        payload.value = null
        retryCount = 0
        return
      }
      validateToken()
      if (isValid.value) {
        scheduleRefresh()
      }
    },
    { immediate: true },
  )

  watch(isValid, (valid) => {
    if (!valid) stopRefresher()
  })

  onUnmounted(() => {
    stopRefresher()
  })

  return {
    payload,
    isValid,
  }
}

