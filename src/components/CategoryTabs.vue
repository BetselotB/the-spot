<script setup>
import { ref, watch, nextTick } from 'vue';
import { 
  Flame, 
  Utensils, 
  Leaf, 
  Coffee, 
  GlassWater, 
  Sparkles, 
  Milk, 
  Droplet,
  GlassWater as MojitoIcon 
} from '@lucide/vue';

const props = defineProps({
  categories: {
    type: Array,
    required: true
  },
  activeCategory: {
    type: String,
    required: true
  }
});

const emit = defineEmits(['selectCategory']);

// Map icon names to actual Lucide component definitions
const iconMap = {
  CupSoda: Flame,      // Used as an alternative for burgers
  Utensils: Utensils,
  Leaf: Leaf,
  Coffee: Coffee,
  IceCream: GlassWater,
  GlassWater: MojitoIcon,
  Milk: Milk,
  Beer: Sparkles,
  Droplet: Droplet
};

const tabsContainer = ref(null);
const tabRefs = ref({});

const selectCategory = (categoryId) => {
  emit('selectCategory', categoryId);
};

// Automatically scroll the active tab to center of mobile screen when changed
watch(() => props.activeCategory, async (newVal) => {
  await nextTick();
  const activeEl = tabRefs.value[newVal];
  if (activeEl && tabsContainer.value) {
    const container = tabsContainer.value;
    const scrollLeft = activeEl.offsetLeft - (container.clientWidth / 2) + (activeEl.clientWidth / 2);
    container.scrollTo({
      left: scrollLeft,
      behavior: 'smooth'
    });
  }
});
</script>

<template>
  <div class="tabs-wrapper glass">
    <div 
      ref="tabsContainer"
      class="tabs-container no-scrollbar"
    >
      <button
        v-for="category in categories"
        :key="category.id"
        :ref="el => { if (el) tabRefs[category.id] = el }"
        @click="selectCategory(category.id)"
        :class="['tab-item', { active: activeCategory === category.id }]"
      >
        <span class="tab-icon-wrapper">
          <component :is="iconMap[category.icon]" :size="18" class="tab-icon" />
        </span>
        <span class="tab-name">{{ category.name }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.tabs-wrapper {
  border-radius: 0;
  border: none;
  padding: 6px 0 10px 0;
  background: transparent;
}

.tabs-container {
  display: flex;
  overflow-x: auto;
  gap: 8px;
  padding: 0 16px;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
}

.tab-item {
  scroll-snap-align: start;
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background: var(--bg-secondary);
  border: 1px solid var(--border);
  border-radius: 8px;
  color: var(--text-secondary);
  font-family: var(--font-body);
  font-size: 0.85rem;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition-smooth);
}

.tab-item:active {
  transform: scale(0.97);
}

.tab-item.active {
  background: var(--primary-soft);
  color: var(--primary-hover);
  border-color: var(--primary);
  font-weight: 600;
}

.tab-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
}

.tab-icon {
  transition: var(--transition-smooth);
}

.tab-item.active .tab-icon {
  transform: rotate(5deg) scale(1.1);
}

.tab-name {
  white-space: nowrap;
}
</style>
