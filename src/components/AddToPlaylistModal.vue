<template>
  <Modal v-model="visible" title="Добавить в плейлист" size="sm">
    <template #body>
      <div v-if="loading" class="loading">Загрузка плейлистов...</div>
      <ul v-else class="playlists-list">
        <li v-for="pl in playlists" :key="pl.id" class="playlist-item">
          <label class="playlist-label">
            <!-- Кастомный чекбокс скрываем, создаём свой -->
            <input
              type="checkbox"
              :checked="pl.has_song"
              :disabled="updatingPlaylistId === pl.id"
              @change="togglePlaylist(pl, $event.target.checked)"
            />
            <span class="custom-checkbox"></span>
            <span class="playlist-title">{{ pl.title }}</span>
            <!-- Иконка плейлиста (декоративная) -->
            <svg class="playlist-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M3 5h18M3 12h18M3 19h12" />
            </svg>
          </label>
          <span v-if="updatingPlaylistId === pl.id" class="spinner"></span>
        </li>
      </ul>
    </template>
    <template #footer>
      <button class="button-secondary" @click="visible = false">Закрыть</button>
    </template>
  </Modal>
</template>

<script setup>
import { ref, watch } from 'vue';
import Modal from './Modal.vue';
import apiFetch from '@/helpers/apiFetch.js';

const props = defineProps({
  trackId: {
    type: Number,
    required: false,
  },
  modelValue: Boolean,   // v-model видимости
});

const emit = defineEmits(['update:modelValue', 'updated']);

const visible = ref(props.modelValue);
watch(visible, (val) => emit('update:modelValue', val));
watch(() => props.modelValue, (val) => (visible.value = val));

const playlists = ref([]);
const loading = ref(false);
const updatingPlaylistId = ref(null);

// Загрузка списка плейлистов для текущего трека
async function loadPlaylists() {
  if (!props.trackId) return;
  loading.value = true;
  try {
    const res = await apiFetch('GET', `/songs/${props.trackId}/user-playlists`);
    if (res.playlists) {
      playlists.value = res.playlists;
    }
  } catch (err) {
    console.error('Ошибка загрузки плейлистов', err);
  } finally {
    loading.value = false;
  }
}

// Обработка изменения чекбокса (добавление/удаление)
async function togglePlaylist(playlist, isChecked) {
  updatingPlaylistId.value = playlist.id;
  try {
    let response;
    if (isChecked) {
      // Добавить трек в плейлист
      response = await apiFetch('POST', `/playlists/${playlist.id}/songs/${props.trackId}`, {
        trackId: props.trackId,
      });
    } else {
      // Удалить трек из плейлиста
      response = await apiFetch('DELETE', `/playlists/${playlist.id}/songs/${props.trackId}`);
    }
    if (response && response.code === 200) {
      // Обновляем локальный флаг has_song
      playlist.has_song = isChecked;
      emit('updated', { playlistId: playlist.id, trackId: props.trackId, hasSong: isChecked });
    } else {
      // Откатываем чекбокс, если запрос не удался
      playlist.has_song = !isChecked;
    }
  } catch (err) {
    console.error('Ошибка', err);
    playlist.has_song = !isChecked; // откат
  } finally {
    updatingPlaylistId.value = null;
  }
}

// Открытие модалки – загружаем плейлисты
watch(visible, (val) => {
  if (val && !playlists.value.length) {
    loadPlaylists();
  }
});
</script>

<style scoped>
/* Общие стили для модального тела */
.loading {
  text-align: center;
  padding: 2rem;
  color: #6c757d;
  font-size: 0.9rem;
}

.playlists-list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.playlist-item {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #f8f9fa;
  border-radius: 16px;
  transition: all 0.2s ease;
}

.playlist-item:hover {
  background: #f1f3f5;
  transform: translateX(4px);
}

/* Лейбл – основная область клика */
.playlist-label {
  flex: 1;
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 12px 16px;
  cursor: pointer;
  user-select: none;
}

/* Скрываем стандартный чекбокс */
.playlist-label input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

/* Кастомный чекбокс */
.custom-checkbox {
  width: 20px;
  height: 20px;
  background: white;
  border: 2px solid #ced4da;
  border-radius: 6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s;
  flex-shrink: 0;
}

/* Состояние checked – добавляем галочку */
.playlist-label input:checked + .custom-checkbox {
  background: #1db954;
  border-color: #1db954;
  position: relative;
}

.playlist-label input:checked + .custom-checkbox::after {
  content: "✓";
  color: white;
  font-size: 14px;
  font-weight: bold;
}

/* Disabled стиль */
.playlist-label input:disabled + .custom-checkbox {
  background: #e9ecef;
  border-color: #dee2e6;
  cursor: not-allowed;
}

.playlist-title {
  font-size: 1rem;
  font-weight: 500;
  color: #212529;
  flex: 1;
}

/* Иконка плейлиста (декор) */
.playlist-icon {
  width: 20px;
  height: 20px;
  color: #adb5bd;
  transition: color 0.2s;
  flex-shrink: 0;
}

.playlist-label:hover .playlist-icon {
  color: #1db954;
}

/* Спиннер */
.spinner {
  width: 18px;
  height: 18px;
  border: 2px solid #e9ecef;
  border-top-color: #1db954;
  border-radius: 50%;
  animation: spin 0.6s linear infinite;
  margin-right: 16px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>