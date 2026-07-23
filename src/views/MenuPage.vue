<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue';
import { ChevronUp, Sparkles, AlertCircle } from '@lucide/vue';
import { categories, menuItems as staticMenuItems } from '../data/menuData.js';
import MenuHeader from '../components/MenuHeader.vue';
import CategoryTabs from '../components/CategoryTabs.vue';
import MenuItemCard from '../components/MenuItemCard.vue';
import MenuItemDetailModal from '../components/MenuItemDetailModal.vue';
import SplashScreen from '../components/SplashScreen.vue';
import { useImagePreloader } from '../composables/useImagePreloader.js';

// ── Dynamic Menu Items Fetching ──────────────────────────────────
const menuItems = ref([]);
const isLoadingMenu = ref(true);

const fetchMenuItems = async () => {
  isLoadingMenu.value = true;
  try {
    const res = await fetch('/api/menu');
    if (res.ok) {
      const data = await res.json();
      menuItems.value = data;
    } else {
      throw new Error('API failed');
    }
  } catch (err) {
    console.error('Failed to load menu items from API, falling back to local data:', err);
    menuItems.value = staticMenuItems;
  } finally {
    isLoadingMenu.value = false;
  }
};

// ── Image preloader ──────────────────────────────────────────────
const { preloadedCategoryIds, startPreloading } = useImagePreloader();

// Show splash only once per browser session
const SPLASH_KEY = 'the_spot_splash_shown';
const showSplash = ref(!sessionStorage.getItem(SPLASH_KEY));
const mainVisible = ref(!showSplash.value);

const onSplashDone = () => {
  showSplash.value = false;
  mainVisible.value = true;
  sessionStorage.setItem(SPLASH_KEY, '1');
};

const searchQuery = ref('');
const activeCategory = ref(categories[0]?.id || '');
const selectedItem = ref(null);
const showScrollTop = ref(false);

// Avoid scroll-spy listener updating the tab while we are programmatically scrolling
let isScrollingFromTab = false;
let scrollTimeout = null;

// Filter and group items based on search query
const isSearching = computed(() => searchQuery.value.trim().length > 0);

const searchResults = computed(() => {
  if (!isSearching.value) return [];
  const query = searchQuery.value.toLowerCase().trim();
  return menuItems.value.filter(item => 
    item.name.toLowerCase().includes(query) || 
    item.description.toLowerCase().includes(query) ||
    item.tags.some(tag => tag.toLowerCase().includes(query))
  );
});

// Group menu items by category for the main view
const itemsByCategory = computed(() => {
  const groups = {};
  categories.forEach(cat => {
    groups[cat.id] = menuItems.value.filter(item => item.categoryId === cat.id);
  });
  return groups;
});

const selectCategory = (categoryId) => {
  activeCategory.value = categoryId;
  isScrollingFromTab = true;
  
  const sectionEl = document.getElementById(`category-${categoryId}`);
  if (sectionEl) {
    // Scroll header height + category tabs height (compact)
    const offset = 150; 
    const elementPosition = sectionEl.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.pageYOffset - offset;
    
    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth'
    });
  }

  // Clear scroll lock flag after scroll animation completes
  if (scrollTimeout) clearTimeout(scrollTimeout);
  scrollTimeout = setTimeout(() => {
    isScrollingFromTab = false;
  }, 800);
};

const handleScroll = () => {
  // Toggle Scroll-to-Top button
  showScrollTop.value = window.scrollY > 400;

  if (isSearching.value || isScrollingFromTab) return;

  // Scroll spy detection (compact offsets)
  const offset = 165; // height of sticky header and navigation
  const scrollPosition = window.scrollY + offset;

  // Find which category section is currently in view
  for (let i = 0; i < categories.length; i++) {
    const cat = categories[i];
    const el = document.getElementById(`category-${cat.id}`);
    if (el) {
      const top = el.offsetTop;
      const height = el.offsetHeight;
      
      if (scrollPosition >= top && scrollPosition < top + height) {
        activeCategory.value = cat.id;
        break;
      }
    }
  }
};

const openItemDetail = (item) => {
  selectedItem.value = item;
};

const closeItemDetail = () => {
  selectedItem.value = null;
};

const scrollToTop = () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
};

// ── Admin Panel State & Actions ─────────────────────────────────
const isAdminView = ref(window.location.hash === '#admin');
const adminToken = ref(sessionStorage.getItem('the_spot_admin_token') || '');
const adminPassword = ref('');
const isAuthenticating = ref(false);
const authError = ref('');

const adminSearchQuery = ref('');
const adminActiveCategory = ref(categories[0]?.id || '');
const adminItems = ref([]);

const isSaving = ref(false);
const saveSuccess = ref(false);
const saveError = ref('');

// Filter items in Admin View
const filteredAdminItems = computed(() => {
  let items = adminItems.value;
  if (!adminSearchQuery.value.trim()) {
    items = items.filter(item => item.categoryId === adminActiveCategory.value);
  } else {
    const q = adminSearchQuery.value.toLowerCase().trim();
    items = items.filter(item => 
      item.name.toLowerCase().includes(q) || 
      item.categoryId.toLowerCase().includes(q)
    );
  }
  return items;
});

// Watch and clone menu items when entering authorized admin panel
watch([isAdminView, adminToken, menuItems], () => {
  if (isAdminView.value && adminToken.value && menuItems.value.length > 0) {
    adminItems.value = JSON.parse(JSON.stringify(menuItems.value));
  }
}, { immediate: true });

const handleHashChange = () => {
  isAdminView.value = window.location.hash === '#admin';
  if (!isAdminView.value) {
    adminPassword.value = '';
    authError.value = '';
  }
};

const handleLogin = async () => {
  if (!adminPassword.value.trim()) {
    authError.value = 'Please enter the admin passcode';
    return;
  }
  isAuthenticating.value = true;
  authError.value = '';
  try {
    const res = await fetch('/api/admin/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password: adminPassword.value.trim() })
    });
    const data = await res.json();
    if (res.ok && data.success) {
      adminToken.value = data.token;
      sessionStorage.setItem('the_spot_admin_token', data.token);
      adminPassword.value = '';
    } else {
      authError.value = data.message || 'Incorrect passcode';
    }
  } catch (err) {
    console.error('Auth error:', err);
    authError.value = 'Failed to connect to authentication server';
  } finally {
    isAuthenticating.value = false;
  }
};

const handleLogout = () => {
  adminToken.value = '';
  sessionStorage.removeItem('the_spot_admin_token');
  adminPassword.value = '';
};

const handleExitAdmin = () => {
  window.location.hash = '';
};

const handleSaveChanges = async () => {
  isSaving.value = true;
  saveError.value = '';
  saveSuccess.value = false;

  const payload = {};
  adminItems.value.forEach(item => {
    payload[item.id] = {
      name: item.name,
      price: Number(item.price) || 0,
      available: item.available !== false
    };
  });

  try {
    const res = await fetch('/api/menu', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${adminToken.value}`
      },
      body: JSON.stringify(payload)
    });
    const data = await res.json();
    if (res.ok && data.success) {
      saveSuccess.value = true;
      // Sync local state
      menuItems.value = menuItems.value.map(item => {
        const edited = adminItems.value.find(ei => ei.id === item.id);
        if (edited) {
          return {
            ...item,
            name: edited.name,
            price: Number(edited.price) || 0,
            available: edited.available
          };
        }
        return item;
      });
      setTimeout(() => {
        saveSuccess.value = false;
      }, 3000);
    } else {
      saveError.value = data.message || 'Failed to save changes';
    }
  } catch (err) {
    console.error('Save error:', err);
    saveError.value = 'Failed to save changes: connection error';
  } finally {
    isSaving.value = false;
  }
};

onMounted(async () => {
  window.addEventListener('scroll', handleScroll);
  window.addEventListener('hashchange', handleHashChange);
  
  await fetchMenuItems();
  startPreloading(menuItems.value);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  window.removeEventListener('hashchange', handleHashChange);
});
</script>

<template>
  <!-- Splash screen - shown only on first visit of each browser session -->
  <SplashScreen v-if="showSplash && !isAdminView" @done="onSplashDone" />

  <!-- Admin Panel View -->
  <div v-if="isAdminView" class="app-container admin-container main-visible">
    <!-- Admin Header -->
    <header class="admin-header glass">
      <div class="admin-header-title">
        <h1 class="brand-title">the-spot Admin</h1>
        <p class="subtitle">Modify menu items & availability</p>
      </div>
      <button v-if="adminToken" @click="handleLogout" class="logout-btn">Log Out</button>
    </header>

    <!-- Login Form -->
    <div v-if="!adminToken" class="admin-login-box">
      <div class="login-card glass animate-scale">
        <div class="lock-icon-container">
          <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lock-icon"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        </div>
        <h2>Access Panel</h2>
        <p>Please enter the secret passcode to manage the digital menu.</p>
        
        <form @submit.prevent="handleLogin" class="login-form">
          <input 
            v-model="adminPassword" 
            type="password" 
            placeholder="Enter passcode..." 
            class="passcode-input"
            autocomplete="current-password"
            required
          />
          <div v-if="authError" class="auth-error-msg">
            {{ authError }}
          </div>
          <button type="submit" :disabled="isAuthenticating" class="login-submit-btn">
            <span v-if="isAuthenticating">Authenticating...</span>
            <span v-else>Unlock Dashboard</span>
          </button>
        </form>
        
        <button @click="handleExitAdmin" class="exit-login-btn">
          ← Back to Customer Menu
        </button>
      </div>
    </div>

    <!-- Admin Content Editor -->
    <div v-else class="admin-editor-content">
      <!-- Search inside admin -->
      <div class="admin-search-bar glass">
        <input 
          v-model="adminSearchQuery" 
          type="text" 
          placeholder="Search items by name..." 
          class="admin-search-input"
        />
      </div>

      <!-- Categories tabs inside admin (hidden if searching) -->
      <div v-if="!adminSearchQuery.trim()" class="admin-category-tabs no-scrollbar">
        <button 
          v-for="cat in categories" 
          :key="cat.id"
          :class="['admin-tab-btn', { active: adminActiveCategory === cat.id }]"
          @click="adminActiveCategory = cat.id"
        >
          {{ cat.name }}
        </button>
      </div>

      <!-- List of items to edit -->
      <div class="admin-items-list no-scrollbar">
        <div 
          v-for="item in filteredAdminItems" 
          :key="item.id" 
          class="admin-item-edit-card glass"
        >
          <div class="admin-card-row">
            <!-- Thumbnail -->
            <img :src="item.image" :alt="item.name" class="admin-item-thumb" />
            
            <div class="admin-fields">
              <!-- Name Input -->
              <div class="input-group">
                <label class="input-label">Item Name</label>
                <input v-model="item.name" type="text" class="field-input text-field" />
              </div>
              
              <!-- Price and Availability row -->
              <div class="fields-row">
                <div class="input-group flex-2">
                  <label class="input-label">Price (ETB)</label>
                  <input v-model.number="item.price" type="number" min="0" step="5" class="field-input number-field" />
                </div>
                
                <div class="input-group flex-1 align-center">
                  <label class="input-label">Available</label>
                  <label class="switch">
                    <input v-model="item.available" type="checkbox" />
                    <span class="slider round"></span>
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div v-if="filteredAdminItems.length === 0" class="admin-empty-state">
          No items match your search.
        </div>
      </div>

      <!-- Floating Save Panel -->
      <div class="save-floating-panel glass">
        <div class="save-status-info">
          <div v-if="saveSuccess" class="save-message success">
            ✓ Changes saved successfully!
          </div>
          <div v-else-if="saveError" class="save-message error">
            ⚠️ {{ saveError }}
          </div>
          <div v-else class="save-message placeholder">
            Make changes and save to apply.
          </div>
        </div>
        <div class="save-actions">
          <button @click="handleExitAdmin" class="save-panel-cancel-btn">
            Exit Admin
          </button>
          <button 
            @click="handleSaveChanges" 
            :disabled="isSaving" 
            class="save-panel-save-btn"
          >
            <span v-if="isSaving">Saving...</span>
            <span v-else>Save Changes</span>
          </button>
        </div>
      </div>
    </div>
  </div>

  <!-- Customer View -->
  <div v-else :class="['app-container', { 'main-visible': mainVisible }]">
    <!-- Sticky Header containing compact brand text & tabs -->
    <div class="sticky-header glass">
      <MenuHeader v-model:searchQuery="searchQuery" />
      <CategoryTabs 
        v-if="!isSearching"
        :categories="categories" 
        :activeCategory="activeCategory"
        @selectCategory="selectCategory"
      />
    </div>

    <!-- Loading State -->
    <div v-if="isLoadingMenu" class="loading-state glass">
      <div class="loading-spinner"></div>
      <p>Loading premium menu...</p>
    </div>

    <!-- Main Content Area -->
    <main v-else class="main-content">
      <!-- Search Results View -->
      <div v-if="isSearching" class="search-results-view">
        <div class="results-header">
          <h2 class="section-title">Search Results</h2>
          <span class="results-count">{{ searchResults.length }} items found</span>
        </div>

        <TransitionGroup
          v-if="searchResults.length > 0"
          name="card-stagger"
          tag="div"
          class="items-list"
        >
          <MenuItemCard 
            v-for="(item, idx) in searchResults" 
            :key="item.id" 
            :item="item"
            :style="{ '--i': idx }"
            :eagerLoad="preloadedCategoryIds.has(item.categoryId)"
            @clickItem="openItemDetail"
          />
        </TransitionGroup>

        <div v-else class="empty-search glass">
          <AlertCircle :size="36" class="empty-icon" />
          <h3>No items found</h3>
          <p>We couldn't find anything matching "{{ searchQuery }}". Try checking your spelling or searching for another ingredient!</p>
        </div>
      </div>

      <!-- Main Category Grouped Menu View -->
      <div v-else class="menu-groups-view">
        <!-- Loop over each category section -->
        <section 
          v-for="category in categories" 
          :key="category.id" 
          :id="`category-${category.id}`"
          class="category-section"
        >
          <div class="category-header">
            <h2 class="category-title">{{ category.name }}</h2>
            <div class="category-divider"></div>
          </div>

          <!-- Grid/List of items in category -->
          <TransitionGroup
            name="card-stagger"
            tag="div"
            class="items-list"
            appear
          >
            <MenuItemCard 
              v-for="(item, idx) in itemsByCategory[category.id]" 
              :key="item.id" 
              :item="item"
              :style="{ '--i': idx }"
              :eagerLoad="preloadedCategoryIds.has(category.id)"
              @clickItem="openItemDetail"
            />
          </TransitionGroup>
        </section>
      </div>
    </main>

    <!-- Footer info -->
    <footer class="menu-footer">
      <p class="footer-tagline">Thank you for choosing the-spot!</p>
      <p class="footer-notes">A taste you’ll remember.</p>
    </footer>
  </div>

  <!-- Details Modal Drawer -->
  <MenuItemDetailModal 
    :item="selectedItem" 
    @close="closeItemDetail"
  />

  <!-- Scroll To Top Button -->
  <button 
    :class="['scroll-top-btn', 'glass', { show: showScrollTop }]"
    @click="scrollToTop"
    aria-label="Scroll to top"
  >
    <ChevronUp :size="20" />
  </button>
</template>

<style scoped>
.sticky-header {
  position: sticky;
  top: 0;
  z-index: 100;
  border-radius: 0 0 var(--radius-md) var(--radius-md);
  border-top: none;
  border-left: none;
  border-right: none;
}

.main-content {
  flex-grow: 1;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.search-results-view {
  display: flex;
  flex-direction: column;
  gap: 16px;
  animation: fadeIn 0.3s ease;
}

.results-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 4px;
  border-bottom: 1px solid var(--border);
}

.section-title {
  font-family: var(--font-heading);
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--primary);
}

.results-count {
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.items-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.empty-search {
  padding: 40px 24px;
  text-align: center;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  margin-top: 20px;
}

.empty-icon {
  color: var(--text-muted);
}

.empty-search h3 {
  font-family: var(--font-heading);
  font-size: 1.2rem;
  color: var(--text-primary);
}

.empty-search p {
  font-size: 0.85rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.category-section {
  padding-top: 24px;
  margin-bottom: 16px;
  scroll-margin-top: 155px; /* Offset for sticky compact tabs */
}

.category-section:first-of-type {
  padding-top: 8px;
}

.category-header {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 16px;
}

.category-title {
  font-family: var(--font-heading);
  font-size: 1.2rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--primary);
  display: flex;
  align-items: center;
  gap: 8px;
}

.category-divider {
  height: 2px;
  background: var(--primary);
  width: 48px;
  border-radius: 2px;
}

.menu-footer {
  padding: 40px 20px;
  text-align: center;
  border-top: 1px solid var(--border);
  background: var(--bg-secondary);
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.footer-tagline {
  font-family: var(--font-heading);
  font-size: 1.35rem;
  color: var(--primary);
  font-style: italic;
}

.footer-notes {
  font-size: 0.75rem;
  color: var(--text-muted);
}

/* Scroll to top button styling */
.scroll-top-btn {
  position: fixed;
  bottom: 24px;
  right: calc(50% - 270px); /* Position it near the edge of the 600px mobile container */
  width: 44px;
  height: 44px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--primary);
  border-color: var(--border-active);
  cursor: pointer;
  z-index: 99;
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.3s ease;
  box-shadow: 0 2px 10px rgba(28, 25, 23, 0.12);
}

@media (max-width: 600px) {
  .scroll-top-btn {
    right: 20px; /* Fallback for screen widths narrower than container */
  }
}

.scroll-top-btn.show {
  opacity: 1;
  transform: translateY(0);
}

.scroll-top-btn:active {
  transform: scale(0.9);
}

/* ─── Main content fade-in after splash ─── */
.app-container {
  opacity: 0;
  transform: translateY(8px);
  transition: opacity 0.5s ease, transform 0.5s ease;
}
.app-container.main-visible {
  opacity: 1;
  transform: translateY(0);
}

/* ─── Card stagger entrance animation ─── */
.card-stagger-enter-active {
  animation: cardSlideIn 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
  animation-delay: calc(var(--i, 0) * 55ms);
}
.card-stagger-leave-active {
  animation: cardSlideOut 0.3s ease forwards;
}
.card-stagger-move {
  transition: transform 0.4s ease;
}

@keyframes cardSlideIn {
  from {
    opacity: 0;
    transform: translateY(22px) scale(0.97);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
@keyframes cardSlideOut {
  to {
    opacity: 0;
    transform: translateY(-12px) scale(0.97);
  }
}

/* ─── Admin View Styles ─── */
.admin-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: var(--bg-primary);
}

.admin-header {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-radius: 0 0 var(--radius-md) var(--radius-md);
  border-top: none;
  border-left: none;
  border-right: none;
}

.admin-header-title h1 {
  font-family: var(--font-heading);
  font-size: 1.3rem;
  font-weight: 700;
  color: var(--primary);
}

.admin-header-title .subtitle {
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.logout-btn {
  background: rgba(239, 68, 94, 0.1);
  border: 1px solid rgba(239, 68, 94, 0.2);
  color: #f43f5e;
  padding: 6px 14px;
  border-radius: 20px;
  font-size: 0.78rem;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition-smooth);
}

.logout-btn:hover {
  background: rgba(239, 68, 94, 0.25);
  border-color: #f43f5e;
}

/* Login Card */
.admin-login-box {
  flex-grow: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.login-card {
  width: 100%;
  max-width: 400px;
  padding: 32px 24px;
  border-radius: var(--radius-lg);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.lock-icon-container {
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: var(--primary-soft);
  color: var(--primary);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 8px;
  border: 1px solid var(--border-active);
}

.login-card h2 {
  font-family: var(--font-heading);
  font-size: 1.4rem;
  font-weight: 700;
  color: var(--text-primary);
}

.login-card p {
  font-size: 0.82rem;
  color: var(--text-secondary);
  line-height: 1.5;
}

.login-form {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 8px;
}

.passcode-input {
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  color: var(--text-primary);
  padding: 12px 16px;
  border-radius: var(--radius-md);
  font-size: 0.9rem;
  outline: none;
  text-align: center;
  letter-spacing: 0.05em;
  transition: var(--transition-smooth);
}

.passcode-input:focus {
  border-color: var(--primary);
  
}

.auth-error-msg {
  color: #f43f5e;
  font-size: 0.78rem;
  font-weight: 500;
  background: rgba(244, 63, 94, 0.08);
  border: 1px solid rgba(244, 63, 94, 0.15);
  padding: 8px;
  border-radius: var(--radius-sm);
}

.login-submit-btn {
  background: var(--primary);
  color: var(--bg-primary);
  border: none;
  padding: 12px;
  border-radius: var(--radius-md);
  font-family: var(--font-heading);
  font-size: 0.9rem;
  font-weight: 700;
  cursor: pointer;
  transition: var(--transition-smooth);
}

.login-submit-btn:hover:not(:disabled) {
  background: var(--primary-hover);
  transform: translateY(-1px);
}

.login-submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.exit-login-btn {
  background: transparent;
  border: none;
  color: var(--text-secondary);
  font-size: 0.8rem;
  cursor: pointer;
  transition: var(--transition-smooth);
}

.exit-login-btn:hover {
  color: var(--primary);
}

/* Admin Editor Content */
.admin-editor-content {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 16px;
  padding-bottom: 150px; /* Space for sticky save footer */
}

.admin-search-bar {
  padding: 2px;
  border-radius: var(--radius-md);
}

.admin-search-input {
  width: 100%;
  background: transparent;
  border: none;
  outline: none;
  padding: 12px 16px;
  color: var(--text-primary);
  font-size: 0.88rem;
}

.admin-category-tabs {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 4px;
}

.admin-tab-btn {
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  padding: 8px 16px;
  border-radius: 50px;
  font-size: 0.78rem;
  font-weight: 500;
  white-space: nowrap;
  cursor: pointer;
  transition: var(--transition-smooth);
}

.admin-tab-btn.active {
  background: var(--primary-soft);
  color: var(--primary);
  border-color: var(--primary);
}

.admin-items-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.admin-item-edit-card {
  padding: 12px;
  border-radius: var(--radius-md);
}

.admin-card-row {
  display: flex;
  gap: 16px;
  align-items: stretch;
}

.admin-item-thumb {
  width: 72px;
  height: 72px;
  border-radius: var(--radius-sm);
  object-fit: cover;
  border: 1px solid var(--border);
  background: var(--bg-tertiary);
  align-self: center;
}

.admin-fields {
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex-grow: 1;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.input-label {
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--text-muted);
  font-weight: 600;
}

.field-input {
  background: rgba(255, 255, 255, 0.03);
  border: 1px solid var(--border);
  border-radius: var(--radius-sm);
  color: var(--text-primary);
  padding: 6px 10px;
  font-size: 0.85rem;
  outline: none;
  transition: var(--transition-smooth);
}

.field-input:focus {
  border-color: var(--primary);
  background: rgba(255, 255, 255, 0.05);
}

.fields-row {
  display: flex;
  gap: 12px;
}

.flex-2 { flex: 2; }
.flex-1 { flex: 1; }
.align-center { align-items: center; }

/* Custom Switch Toggle */
.switch {
  position: relative;
  display: inline-block;
  width: 44px;
  height: 24px;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: var(--bg-tertiary);
  border: 1px solid var(--border);
  transition: .3s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 16px;
  width: 16px;
  left: 3px;
  bottom: 3px;
  background-color: var(--text-muted);
  transition: .3s;
}

input:checked + .slider {
  background-color: var(--border-active);
  border-color: var(--primary);
}

input:checked + .slider:before {
  transform: translateX(20px);
  background-color: var(--primary);
}

.slider.round {
  border-radius: 34px;
}

.slider.round:before {
  border-radius: 50%;
}

.admin-empty-state {
  text-align: center;
  padding: 32px;
  color: var(--text-muted);
  font-size: 0.85rem;
}

/* Save Floating Panel */
.save-floating-panel {
  position: fixed;
  bottom: 20px;
  left: calc(50% - 280px);
  width: 560px;
  padding: 16px 20px;
  border-radius: var(--radius-lg);
  display: flex;
  flex-direction: column;
  gap: 12px;
  z-index: 100;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.6);
}

@media (max-width: 600px) {
  .save-floating-panel {
    left: 16px;
    right: 16px;
    width: auto;
  }
}

.save-status-info {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 24px;
}

.save-message {
  font-size: 0.8rem;
  font-weight: 500;
}

.save-message.success {
  color: #10b981;
}

.save-message.error {
  color: #f43f5e;
}

.save-message.placeholder {
  color: var(--text-muted);
}

.save-actions {
  display: flex;
  gap: 12px;
}

.save-panel-cancel-btn {
  flex: 1;
  background: var(--bg-tertiary);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  padding: 10px;
  border-radius: var(--radius-md);
  font-family: var(--font-heading);
  font-weight: 600;
  font-size: 0.85rem;
  cursor: pointer;
  transition: var(--transition-smooth);
}

.save-panel-cancel-btn:hover {
  background: rgba(255, 255, 255, 0.05);
  color: var(--text-primary);
}

.save-panel-save-btn {
  flex: 2;
  background: var(--primary);
  color: var(--bg-primary);
  border: none;
  padding: 10px;
  border-radius: var(--radius-md);
  font-family: var(--font-heading);
  font-weight: 700;
  font-size: 0.85rem;
  cursor: pointer;
  transition: var(--transition-smooth);
}

.save-panel-save-btn:hover:not(:disabled) {
  background: var(--primary-hover);
  
}

.save-panel-save-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Animations */
.animate-scale {
  animation: scaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* Dynamic Loading Spinners */
.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 48px 24px;
  gap: 16px;
  border-radius: var(--radius-lg);
  margin: 40px auto;
  width: calc(100% - 32px);
  max-width: 568px;
}

.loading-state p {
  font-family: var(--font-heading);
  font-size: 0.95rem;
  color: var(--text-secondary);
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid var(--primary-soft);
  border-radius: 50%;
  border-top-color: var(--primary);
  animation: spin 1s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>

