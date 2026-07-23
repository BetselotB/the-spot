/**
 * useImagePreloader
 *
 * Preloads food images one category at a time, in order.
 * This warms the browser cache so images are instant when the user
 * scrolls to each section.
 *
 * Strategy:
 *  1. Start immediately when the app mounts (during the splash screen).
 *  2. Preload all images for category[0] in parallel.
 *  3. When done, move on to category[1], and so on.
 *  4. Expose `preloadedCategoryIds` (a reactive Set) so the template
 *     knows which categories are already cached and can use
 *     loading="eager" instead of loading="lazy".
 */
import { ref, readonly } from 'vue';
import { categories } from '../data/menuData.js';

/**
 * Loads a single image URL using an off-screen Image object.
 * Resolves regardless of success or failure so we never stall the queue.
 */
function loadImage(url) {
  return new Promise(resolve => {
    const img = new window.Image();
    img.onload  = resolve;
    img.onerror = resolve;
    img.src = url;
  });
}

export function useImagePreloader() {
  // Set of category IDs whose images are fully cached
  const preloadedCategoryIds = ref(new Set());

  // Which category is currently being preloaded (for debug / future UI)
  const loadingCategoryId = ref(null);

  /**
   * Kick off sequential category preloading.
   * Call this once from onMounted() after items are fetched.
   */
  async function startPreloading(items) {
    if (!items || items.length === 0) return;

    // Build the map: categoryId → array of image URLs dynamically
    const imageMap = new Map(
      categories.map(cat => {
        const urls = [];
        items
          .filter(item => item.categoryId === cat.id)
          .forEach(item => {
            if (item.image && !urls.includes(item.image)) {
              urls.push(item.image);
            }
            if (item.images) {
              item.images.forEach(img => {
                if (img && !urls.includes(img)) {
                  urls.push(img);
                }
              });
            }
          });
        return [cat.id, urls];
      })
    );

    for (const cat of categories) {
      const urls = imageMap.get(cat.id) || [];
      if (urls.length === 0) {
        // Nothing to load — mark as done immediately
        preloadedCategoryIds.value = new Set([...preloadedCategoryIds.value, cat.id]);
        continue;
      }

      loadingCategoryId.value = cat.id;

      // Load all images in this category in parallel
      await Promise.all(urls.map(loadImage));

      // Mark complete — trigger reactivity with a new Set
      preloadedCategoryIds.value = new Set([...preloadedCategoryIds.value, cat.id]);
      loadingCategoryId.value = null;
    }
  }

  return {
    /** Reactive set of category IDs that have finished preloading */
    preloadedCategoryIds: readonly(preloadedCategoryIds),
    /** Currently loading category (null when idle) */
    loadingCategoryId:    readonly(loadingCategoryId),
    startPreloading,
  };
}

