import { ref, watch, onUnmounted } from 'vue';
import { parseJwt } from '@/helpers/jwt.js';
import apiFetch from '@/helpers/apiFetch.js';

export default function useJwtRefresher(token, setToken) {
  const payload = ref(null);
  const isValid = ref(false);
  let refreshTimer = null;
  let isRefreshing = false;

  const REFRESH_THRESHOLD = 60;
  const MAX_RETRIES = 2;
  let retryCount = 0;

  // Валидация и декодирование токена
  const validateToken = () => {
    if (!token.value) {
      payload.value = null;
      isValid.value = false;
      return false;
    }
    const decoded = parseJwt(token.value);
    if (!decoded?.exp) {
      payload.value = null;
      isValid.value = false;
      return false;
    }
    payload.value = decoded;
    isValid.value = true;
    return true;
  };

  // Сколько секунд осталось до порога обновления (exp - REFRESH_THRESHOLD)
  const getSecondsUntilRefresh = () => {
    if (!payload.value?.exp) return 0;
    const now = Math.floor(Date.now() / 1000);
    const refreshAt = payload.value.exp - REFRESH_THRESHOLD;
    return Math.max(0, refreshAt - now);
  };

  // Запланировать следующее обновление (однократный таймер)
  const scheduleRefresh = () => {
    if (refreshTimer) clearTimeout(refreshTimer);
    if (!isValid.value) return;

    const seconds = getSecondsUntilRefresh();
    if (seconds <= 0) {
      // Уже пора обновлять, делаем это немедленно
      refreshToken();
    } else {
      // Ждём до наступления момента обновления
      refreshTimer = setTimeout(() => {
        refreshToken();
      }, seconds * 1000);
    }
  };

  // Обновление токена с retry-логикой
  const refreshToken = async () => {
    if (isRefreshing) return; // уже идёт запрос
    isRefreshing = true;

    try {
      const response = await apiFetch('GET', '/refresh');
      if (response?.code === 200 && response.accessToken) {
        setToken(response.accessToken);
        retryCount = 0; // сброс счётчика при успехе
        // Таймер перезапустится автоматически из watch на token
      } else {
        throw new Error('Invalid refresh response');
      }
    } catch (error) {
      console.error('Refresh failed:', error);
      if (retryCount < MAX_RETRIES) {
        retryCount++;
        // Повторная попытка через экспоненциальную задержку
        setTimeout(() => {
          refreshToken();
        }, 1000 * Math.pow(2, retryCount));
      } else {
        // Исчерпали попытки – токен больше не обновить
        isValid.value = false;
        setToken(null); // логаут
      }
    } finally {
      isRefreshing = false;
    }
  };

  // Остановка таймера и очистка
  const stopRefresher = () => {
    if (refreshTimer) {
      clearTimeout(refreshTimer);
      refreshTimer = null;
    }
  };

  // Следим за изменением токена
  watch(
    token,
    (newToken) => {
      stopRefresher();
      if (!newToken) {
        isValid.value = false;
        payload.value = null;
        retryCount = 0;
        return;
      }
      validateToken();
      if (isValid.value) {
        scheduleRefresh();
      }
    },
    { immediate: true }
  );

  // Если валидность упала (например, при ошибках) – останавливаем всё
  watch(isValid, (valid) => {
    if (!valid) stopRefresher();
  });

  onUnmounted(() => {
    stopRefresher();
  });

  return {
    payload,     // декодированный токен (полезно для отображения user info)
    isValid,     // флаг, что токен ещё жив и не требует обновления
  };
}