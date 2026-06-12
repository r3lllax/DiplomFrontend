<template>
  <div v-if="visible" class="legal-overlay">
    <div class="legal-modal">
      <h2 class="legal-title">Пользовательское соглашение</h2>
      <div class="legal-content">
        <p><strong>Предупреждение для людей с эпилепсией</strong><br>
          Некоторые материалы сайта (анимации, видео, световые эффекты) могут вызывать приступы у людей с фоточувствительной эпилепсией. Будьте осторожны.</p>

        <p><strong>Ответственность за контент</strong><br>
          Вы несёте полную ответственность за загружаемый, публикуемый и распространяемый контент. Запрещено размещать материалы, нарушающие законодательство РФ (экстремизм, пропаганда наркотиков, оскорбления, нарушение авторских прав).</p>

        <p><strong>Возрастное ограничение</strong><br>
          Сайт предназначен для пользователей старше 18 лет. Регистрируясь, вы подтверждаете, что достигли совершеннолетия.</p>

      </div>
      <div class="legal-footer">
        <button class="btn-accept" @click="accept">Я принимаю условия</button>
        <button class="btn-decline" @click="decline">Не принимаю (покинуть сайт)</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const visible = ref(false);
const STORAGE_KEY = 'legal_notice_accepted';

onMounted(() => {
  const accepted = localStorage.getItem(STORAGE_KEY);
  if (accepted !== 'true') {
    visible.value = true;
  }
});

function accept() {
  localStorage.setItem(STORAGE_KEY, 'true');
  visible.value = false;
}

function decline() {
  // Вариант 1: очистить localStorage и перенаправить на страницу "Доступ закрыт"
  localStorage.clear(); // или просто не сохранять флаг
  window.location.href = 'https://www.google.com'; // уйти с сайта
  // Или показать сообщение:
  // document.body.innerHTML = '<h1>Доступ запрещён</h1><p>Вы не приняли условия.</p>';
}
</script>

<style scoped>
.legal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.85);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10000;
}

.legal-modal {
  background: #CFCFCF;
  max-width: 550px;
  width: 90%;
  border-radius: 28px;
  padding: 1.8rem;
  box-shadow: 0 25px 50px -12px black;
  color: #636363FF;
  animation: slideUp 0.3s ease;
}

.legal-title {
  font-size: 1.8rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  text-align: center;
  color: #636363;
}

.legal-content {
  font-size: 0.95rem;
  line-height: 1.5;
  margin-bottom: 2rem;
  max-height: 60vh;
  overflow-y: auto;
  padding-right: 8px;
}

.legal-content p {
  margin: 1rem 0;
}

.legal-content a {
  color: #1db954;
  text-decoration: none;
}

.legal-footer {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}

.btn-accept, .btn-decline {
  flex: 1;
  padding: 12px;
  border: none;
  border-radius: 40px;
  font-weight: 600;
  cursor: pointer;
  transition: 0.2s;
}

.btn-accept {
  background: #1db954;
  color: white;
}
.btn-accept:hover {
  background: #17a44a;
  transform: scale(1.02);
}

.btn-decline {
  background: #334155;
  color: #e2e8f0;
}
.btn-decline:hover {
  background: #475569;
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Стилизация скроллбара */
.legal-content::-webkit-scrollbar {
  width: 6px;
}
.legal-content::-webkit-scrollbar-track {
  background: #0f172a;
  border-radius: 4px;
}
.legal-content::-webkit-scrollbar-thumb {
  background: #1db954;
  border-radius: 4px;
}
</style>