<script setup>
import { ref } from 'vue';

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  // When true the browser will load this image eagerly (category is preloaded)
  eagerLoad: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['clickItem']);

const imageLoaded = ref(false);
const imageError = ref(false);

const handleImageLoad = () => {
  imageLoaded.value = true;
};

const handleImageError = () => {
  imageError.value = true;
  imageLoaded.value = true;
};

const handleClick = () => {
  if (props.item.available !== false) {
    emit('clickItem', props.item);
  }
};
</script>

<template>
  <div 
    :class="['menu-card', 'glass', { 'is-unavailable': item.available === false }]" 
    @click="handleClick"
  >
    <!-- Image Area with Loader and Fallback -->
    <div class="image-wrapper">
      <div v-if="!imageLoaded" class="image-skeleton"></div>
      
      <img 
        v-show="imageLoaded && !imageError"
        :src="item.image" 
        :alt="item.name"
        class="card-image"
        :loading="eagerLoad ? 'eager' : 'lazy'"
        :fetchpriority="eagerLoad ? 'high' : 'low'"
        decoding="async"
        @load="handleImageLoad"
        @error="handleImageError"
      />
      
      <div v-if="imageError" class="image-fallback">
        <span class="fallback-icon">🍽️</span>
      </div>

      <!-- Sold Out Overlay -->
      <div v-if="item.available === false" class="sold-out-overlay">
        <span class="sold-out-text">SOLD OUT</span>
      </div>

      <!-- Quick Fasting / Vegan badge on the image itself (hide if sold out) -->
      <span v-if="item.tags.includes('Fasting') && item.available !== false" class="overlay-badge fasting-badge">
        🌱 Fasting
      </span>
    </div>

    <!-- Info Area -->
    <div class="card-content">
      <div class="card-header">
        <h3 class="item-name">{{ item.name }}</h3>
        <span class="price-tag card-price">{{ item.price }}</span>
      </div>
      
      <p class="item-description">{{ item.description }}</p>
      
      <!-- Tags list -->
      <div class="tags-container">
        <span 
          v-for="tag in item.tags.filter(t => t !== 'Fasting')" 
          :key="tag"
          :class="['badge', { 'badge-vegan': tag.toLowerCase() === 'vegan' }]"
        >
          {{ tag }}
        </span>
        <span v-if="item.calories" class="calorie-badge">
          🔥 {{ item.calories }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.menu-card {
  display: flex;
  flex-direction: row;
  align-items: stretch;
  gap: 16px;
  padding: 12px;
  border-radius: var(--radius-md);
  cursor: pointer;
  transition: var(--transition-bounce);
  overflow: hidden;
}

.menu-card.is-unavailable {
  opacity: 0.55;
  cursor: not-allowed;
}

.menu-card:not(.is-unavailable):active {
  transform: scale(0.98);
  border-color: var(--primary);
}

.menu-card:not(.is-unavailable):hover {
  border-color: var(--primary);
  box-shadow: 0 2px 10px rgba(28, 25, 23, 0.08);
  transform: translateY(-1px);
}

.image-wrapper {
  position: relative;
  width: 96px;
  height: 96px;
  border-radius: var(--radius-sm);
  overflow: hidden;
  flex-shrink: 0;
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: var(--transition-smooth);
}

.menu-card:not(.is-unavailable):hover .card-image {
  transform: scale(1.05);
}

.sold-out-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.82);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 2;
}

.sold-out-text {
  font-family: var(--font-heading);
  font-size: 0.7rem;
  font-weight: 800;
  color: #f43f5e;
  border: 1.5px solid #f43f5e;
  padding: 2px 4px;
  border-radius: 4px;
  transform: rotate(-12deg);
  letter-spacing: 0.05em;
  box-shadow: 0 2px 8px rgba(244, 63, 94, 0.2);
}

.image-skeleton {
  width: 100%;
  height: 100%;
  background: var(--bg-tertiary);
  animation: pulse 1.2s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.55; }
}

.image-fallback {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-tertiary);
}

.fallback-icon {
  font-size: 2rem;
  opacity: 0.6;
}

.overlay-badge {
  position: absolute;
  bottom: 6px;
  left: 6px;
  padding: 2px 6px;
  font-size: 0.65rem;
  font-weight: 700;
  border-radius: 4px;
}

.fasting-badge {
  background: #0f766e;
  color: white;
  border: 1px solid #0f766e;
}

.card-content {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex-grow: 1;
  min-width: 0; /* Enable text clipping in flex items */
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
}

.item-name {
  font-family: var(--font-heading);
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
  line-height: 1.2;
  /* Multi-line clamp just in case */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.card-price {
  font-size: 1rem;
  white-space: nowrap;
}

.item-description {
  font-size: 0.8rem;
  color: var(--text-secondary);
  line-height: 1.4;
  margin: 6px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
}

.tags-container {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  align-items: center;
}

.calorie-badge {
  font-size: 0.7rem;
  color: var(--text-muted);
  font-weight: 500;
}
</style>
