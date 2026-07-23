<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue';
import { X, Flame, ShieldAlert, Sparkles, Leaf, ChevronLeft, ChevronRight } from '@lucide/vue';

const props = defineProps({
  item: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['close']);

// Local state for modal visibility to drive animations
const isVisible = ref(false);

const close = () => {
  isVisible.value = false;
  // Let animation finish before emitting event
  setTimeout(() => {
    emit('close');
  }, 300);
};

// Slider state
const currentImageIndex = ref(0);
const touchStartX = ref(0);
const touchEndX = ref(0);

const nextImage = () => {
  if (!props.item || !props.item.images) return;
  currentImageIndex.value = (currentImageIndex.value + 1) % props.item.images.length;
};

const prevImage = () => {
  if (!props.item || !props.item.images) return;
  currentImageIndex.value = (currentImageIndex.value - 1 + props.item.images.length) % props.item.images.length;
};

const setImageIndex = (index) => {
  currentImageIndex.value = index;
};

const handleTouchStart = (e) => {
  touchStartX.value = e.touches[0].clientX;
  touchEndX.value = e.touches[0].clientX;
};

const handleTouchMove = (e) => {
  touchEndX.value = e.touches[0].clientX;
};

const handleTouchEnd = () => {
  const swipeDistance = touchStartX.value - touchEndX.value;
  const threshold = 50; // min distance for swipe
  if (Math.abs(swipeDistance) > threshold) {
    if (swipeDistance > 0) {
      nextImage();
    } else {
      prevImage();
    }
  }
};

// Lock/unlock body scroll when modal is open
watch(() => props.item, (newVal) => {
  if (newVal) {
    currentImageIndex.value = 0;
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      isVisible.value = true;
    }, 50);
  } else {
    document.body.style.overflow = '';
    isVisible.value = false;
  }
}, { immediate: true });

onMounted(() => {
  if (props.item) {
    currentImageIndex.value = 0;
    document.body.style.overflow = 'hidden';
    setTimeout(() => {
      isVisible.value = true;
    }, 50);
  }
});

onUnmounted(() => {
  document.body.style.overflow = '';
});
</script>

<template>
  <div 
    v-if="item" 
    :class="['modal-overlay', { show: isVisible }]" 
    @click.self="close"
  >
    <!-- Drawer Container -->
    <div :class="['modal-drawer', 'glass', { show: isVisible }]">
      <!-- Drag handle line for drawer aesthetic -->
      <div class="drag-handle" @click="close"></div>
      
      <!-- Close Button -->
      <button class="close-btn" @click="close" aria-label="Close modal">
        <X :size="20" />
      </button>

      <!-- Modal Content Scrollable -->
      <div class="modal-content no-scrollbar">
        <!-- Hero Image (Carousel if multiple images exist) -->
        <div 
          class="hero-image-wrapper"
          @touchstart="handleTouchStart"
          @touchmove="handleTouchMove"
          @touchend="handleTouchEnd"
        >
          <div 
            v-if="item.images && item.images.length > 0" 
            class="carousel-track" 
            :style="{ transform: `translateX(-${currentImageIndex * 100}%)` }"
          >
            <div 
              v-for="(imgSrc, idx) in item.images" 
              :key="imgSrc" 
              class="carousel-slide"
            >
              <img :src="imgSrc" :alt="item.name" class="hero-image" />
            </div>
          </div>
          <img v-else :src="item.image" :alt="item.name" class="hero-image" />
          
          <div class="hero-image-overlay"></div>
          
          <!-- Navigation Arrows -->
          <template v-if="item.images && item.images.length > 1">
            <button class="nav-arrow prev-arrow" @click.stop="prevImage" aria-label="Previous image">
              <ChevronLeft :size="20" />
            </button>
            <button class="nav-arrow next-arrow" @click.stop="nextImage" aria-label="Next image">
              <ChevronRight :size="20" />
            </button>

            <!-- Indicators / Dots -->
            <div class="carousel-indicators">
              <span 
                v-for="(_, idx) in item.images" 
                :key="idx" 
                :class="['indicator-dot', { active: idx === currentImageIndex }]"
                @click.stop="setImageIndex(idx)"
              ></span>
            </div>
          </template>

          <div class="hero-labels">
            <span 
              v-for="tag in item.tags" 
              :key="tag"
              :class="['badge', { 'badge-vegan': tag.toLowerCase() === 'vegan' || tag === 'Fasting' }]"
            >
              {{ tag }}
            </span>
          </div>
        </div>

        <!-- Details Section -->
        <div class="details-section">
          <div class="title-price-row">
            <h2 class="detail-title">{{ item.name }}</h2>
            <div v-if="item.available !== false" class="price-tag detail-price">{{ item.price }}</div>
            <div v-else class="sold-out-badge">Sold Out</div>
          </div>

          <div class="separator"></div>

          <!-- Description -->
          <div class="info-block">
            <h4 class="block-title">Description</h4>
            <p class="detail-description">{{ item.description }}</p>
          </div>

          <!-- Quick facts/attributes -->
          <div class="info-grid">
            <div v-if="item.calories" class="info-card">
              <Flame class="info-card-icon text-orange" :size="20" />
              <div class="info-card-text">
                <span class="info-card-label">Energy</span>
                <span class="info-card-value">{{ item.calories }}</span>
              </div>
            </div>

            <div class="info-card">
              <Sparkles class="info-card-icon text-gold" :size="20" />
              <div class="info-card-text">
                <span class="info-card-label">Prep Style</span>
                <span class="info-card-value">Take Away / Dine-in</span>
              </div>
            </div>

            <div v-if="item.tags.includes('Fasting')" class="info-card">
              <Leaf class="info-card-icon text-green" :size="20" />
              <div class="info-card-text">
                <span class="info-card-label">Fasting Diet</span>
                <span class="info-card-value">100% Plant-Based</span>
              </div>
            </div>
          </div>
          
          <div class="disclaimer-box">
            <ShieldAlert :size="16" class="disclaimer-icon" />
            <span>If you have allergies or specific dietary requirements, please inform our staff when ordering.</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.45);
  z-index: 200;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease;
}

.modal-overlay.show {
  opacity: 1;
  pointer-events: auto;
}

.modal-drawer {
  width: 100%;
  max-width: 600px;
  max-height: 85vh;
  border-radius: var(--radius-lg) var(--radius-lg) 0 0;
  border-bottom: none;
  border-left: none;
  border-right: none;
  display: flex;
  flex-direction: column;
  transform: translateY(100%);
  transition: transform 0.35s cubic-bezier(0.32, 0.94, 0.6, 1);
  overflow: hidden;
  box-shadow: 0 -10px 40px rgba(0, 0, 0, 0.5);
}

.modal-drawer.show {
  transform: translateY(0);
}

.drag-handle {
  width: 40px;
  height: 4px;
  background: var(--text-muted);
  border-radius: 2px;
  margin: 12px auto 6px auto;
  opacity: 0.5;
  cursor: pointer;
  flex-shrink: 0;
}

.close-btn {
  position: absolute;
  top: 16px;
  right: 16px;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: rgba(0, 0, 0, 0.5);
  border: 1px solid var(--border);
  color: var(--text-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: var(--transition-smooth);
  z-index: 10;
}

.close-btn:hover {
  background: rgba(255, 255, 255, 0.1);
}

.modal-content {
  overflow-y: auto;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.hero-image-wrapper {
  position: relative;
  width: 100%;
  height: 250px;
  overflow: hidden;
  flex-shrink: 0;
}

.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.hero-image-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(28, 25, 23, 0.35);
}

.hero-labels {
  position: absolute;
  bottom: 16px;
  left: 20px;
  display: flex;
  gap: 8px;
}

.details-section {
  padding: 24px 20px 30px 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.title-price-row {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
}

.detail-title {
  font-family: var(--font-heading);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.2;
}

.detail-price {
  font-size: 1.4rem;
  white-space: nowrap;
}

.sold-out-badge {
  font-family: var(--font-heading);
  font-size: 0.85rem;
  font-weight: 700;
  color: #f43f5e;
  background: rgba(244, 63, 94, 0.1);
  border: 1px solid rgba(244, 63, 94, 0.2);
  padding: 4px 10px;
  border-radius: 50px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  align-self: center;
}

.separator {
  height: 1px;
  background: var(--border);
  width: 100%;
}

.block-title {
  font-family: var(--font-heading);
  font-size: 0.9rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--primary);
  margin-bottom: 8px;
}

.detail-description {
  font-size: 0.9rem;
  color: var(--text-secondary);
  line-height: 1.6;
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
}

@media (max-width: 480px) {
  .info-grid {
    grid-template-columns: 1fr;
  }
}

.info-card {
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  padding: 12px 16px;
  border-radius: var(--radius-md);
  display: flex;
  align-items: center;
  gap: 12px;
}

.info-card-icon {
  flex-shrink: 0;
}

.text-orange { color: #f97316; }
.text-gold { color: var(--primary); }
.text-green { color: #10b981; }

.info-card-text {
  display: flex;
  flex-direction: column;
}

.info-card-label {
  font-size: 0.7rem;
  color: var(--text-muted);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.info-card-value {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-primary);
}

.disclaimer-box {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px 14px;
  background: var(--primary-soft);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text-secondary);
  font-size: 0.75rem;
  line-height: 1.4;
}

.disclaimer-icon {
  color: var(--primary);
  flex-shrink: 0;
  margin-top: 2px;
}

/* Carousel / Slider Styles */
.carousel-track {
  display: flex;
  width: 100%;
  height: 100%;
  transition: transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.carousel-slide {
  min-width: 100%;
  width: 100%;
  height: 100%;
  flex-shrink: 0;
}

.nav-arrow {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.15);
  color: white;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 5;
  transition: var(--transition-smooth);
}

.nav-arrow:hover {
  background: rgba(0, 0, 0, 0.6);
  border-color: rgba(255, 255, 255, 0.3);
}

.prev-arrow {
  left: 12px;
}

.next-arrow {
  right: 12px;
}

.carousel-indicators {
  position: absolute;
  bottom: 12px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 6px;
  z-index: 5;
  background: rgba(0, 0, 0, 0.45);
  padding: 4px 8px;
  border-radius: 8px;
}

.indicator-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.4);
  cursor: pointer;
  transition: all 0.2s ease;
}

.indicator-dot.active {
  background: var(--primary);
  width: 16px;
  border-radius: 3px;
}
</style>
