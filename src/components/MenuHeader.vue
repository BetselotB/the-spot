<script setup>
import { ref, onMounted } from 'vue';
import { Search, X } from '@lucide/vue';

const props = defineProps({
  searchQuery: {
    type: String,
    required: true
  }
});

const emit = defineEmits(['update:searchQuery']);

const isOpen = ref(true);

const checkOpeningStatus = () => {
  const now = new Date();
  const hours = now.getHours();
  isOpen.value = hours >= 8 && hours < 22;
};

onMounted(() => {
  checkOpeningStatus();
  setInterval(checkOpeningStatus, 60000);
});

const onSearchInput = (event) => {
  emit('update:searchQuery', event.target.value);
};

const clearSearch = () => {
  emit('update:searchQuery', '');
};
</script>

<template>
  <header class="header">
    <div class="brand-row">
      <div class="brand-info">
        <RouterLink to="/" class="brand-title">the-spot</RouterLink>
        <span class="brand-tag">Menu</span>
      </div>
      <div class="status-info">
        <span :class="['status-pill', isOpen ? 'open' : 'closed']">
          <span class="status-dot"></span>
          {{ isOpen ? 'Open' : 'Closed' }}
        </span>
      </div>
    </div>

    <div class="search-container">
      <Search class="search-icon" :size="16" />
      <input
        type="text"
        :value="searchQuery"
        @input="onSearchInput"
        placeholder="Search dishes or drinks..."
        class="search-input"
      />
      <button 
        v-if="searchQuery" 
        @click="clearSearch" 
        class="clear-button"
        aria-label="Clear search"
      >
        <X :size="14" />
      </button>
    </div>
  </header>
</template>

<style scoped>
.header {
  padding: 12px 16px 10px 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
}

.brand-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  width: 100%;
}

.brand-info {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.brand-title {
  font-family: var(--font-heading);
  font-size: 1.7rem;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: var(--text-primary);
  line-height: 1;
  text-decoration: none;
}

.brand-tag {
  font-family: var(--font-heading);
  font-size: 1rem;
  font-style: italic;
  font-weight: 500;
  color: var(--primary);
}

.status-pill {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  padding: 4px 10px;
  border-radius: 6px;
  font-weight: 600;
  font-size: 0.7rem;
}

.status-pill.open {
  background: #e8f7f0;
  color: #0f766e;
  border: 1px solid #99d4c0;
}

.status-pill.closed {
  background: #fef2f2;
  color: #b91c1c;
  border: 1px solid #fecaca;
}

.status-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background-color: currentColor;
}

.search-container {
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
}

.search-icon {
  position: absolute;
  left: 12px;
  color: var(--text-secondary);
  pointer-events: none;
}

.search-input {
  width: 100%;
  padding: 8px 36px 8px 36px;
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text-primary);
  font-family: var(--font-body);
  font-size: 0.85rem;
  transition: var(--transition-smooth);
}

.search-input:focus {
  outline: none;
  border-color: var(--primary);
  background: var(--bg-primary);
  box-shadow: 0 0 0 2px var(--primary-soft);
}

.clear-button {
  position: absolute;
  right: 10px;
  background: none;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border-radius: 6px;
  transition: var(--transition-smooth);
}

.clear-button:hover {
  background: var(--bg-tertiary);
  color: var(--text-primary);
}
</style>
