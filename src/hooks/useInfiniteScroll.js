import { ref, onMounted, onUnmounted } from 'vue';

export function useInfiniteScroll(loadMore, options = {}) {
  const {
    threshold = 0.1,           // сработать когда 10% элемента видно
    rootMargin = '0px 0px 200px 0px', // начать загрузку за 200px до появления
  } = options;

  const triggerRef = ref(null);
  let observer = null;
  const isLoading = ref(false);
  const isFinished = ref(false); // все данные загружены

  const handleIntersect = (entries) => {
    const entry = entries[0];
    if (entry.isIntersecting && !isLoading.value && !isFinished.value) {
      loadMore();
    }
  };

  onMounted(() => {
    observer = new IntersectionObserver(handleIntersect, {
      threshold,
      rootMargin,
    });
    if (triggerRef.value) {
      observer.observe(triggerRef.value);
    }
  });

  onUnmounted(() => {
    if (observer) {
      observer.disconnect();
    }
  });

  // Функция, которую можно вызвать, если данные закончились
  const finish = () => {
    isFinished.value = true;
  };

  return {
    triggerRef,
    isLoading,
    isFinished,
    finish,
  };
}