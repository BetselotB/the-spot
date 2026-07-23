<script setup>
import { MapPin, Star, ArrowRight, Phone } from '@lucide/vue';
</script>

<template>
  <div class="landing">
    <header class="nav">
      <RouterLink to="/" class="nav-brand">the-spot</RouterLink>
      <nav class="nav-links">
        <RouterLink to="/menu">Menu</RouterLink>
        <a href="#visit">Visit</a>
      </nav>
    </header>

    <section class="hero">
      <img
        class="hero-img"
        src="/images/hero-bar.jpeg"
        alt="The Spot bar — barista preparing drinks"
      />
      <div class="hero-veil"></div>
      <div class="hero-content">
        <p class="eyebrow">Restaurant &amp; Bar · Bole, Addis Ababa</p>
        <h1 class="brand">the-spot</h1>
        <p class="tagline">Elevating nightlife in Bole.</p>
        <div class="cta-row">
          <RouterLink to="/menu" class="btn-primary">
            View Menu
            <ArrowRight :size="18" />
          </RouterLink>
          <a
            class="btn-ghost"
            href="https://www.google.com/maps/search/?api=1&query=XQRV%2BRC9+Addis+Ababa"
            target="_blank"
            rel="noopener"
          >
            Directions
          </a>
        </div>
      </div>
    </section>

    <section class="strip">
      <div class="strip-item">
        <Star :size="18" class="gold" />
        <div>
          <strong>5.0</strong>
          <span>Google reviews</span>
        </div>
      </div>
      <div class="strip-item">
        <MapPin :size="18" class="gold" />
        <div>
          <strong>Bole</strong>
          <span>XQRV+RC9, Addis Ababa</span>
        </div>
      </div>
      <div class="strip-item">
        <Phone :size="18" class="gold" />
        <div>
          <strong>Now Open</strong>
          <span>Food, coffee &amp; cocktails</span>
        </div>
      </div>
    </section>

    <section class="about">
      <div class="about-copy">
        <h2>A modern lounge in the heart of Bole</h2>
        <p>
          Warm lighting, crafted drinks, and a kitchen built for sharing —
          The Spot is where Addis comes for dinner, coffee, and late nights.
        </p>
        <RouterLink to="/menu" class="text-link">
          Explore the full menu
          <ArrowRight :size="16" />
        </RouterLink>
      </div>
      <div class="about-visual">
        <img
          src="/images/hero-interior.jpeg"
          alt="The Spot dining room and promotional atmosphere"
        />
      </div>
    </section>

    <section id="visit" class="visit">
      <h2>Visit us</h2>
      <p class="visit-sub">XQRV+RC9, Addis Ababa · Bole</p>
      <div class="visit-actions">
        <a
          class="btn-primary"
          href="https://www.google.com/maps/search/?api=1&query=XQRV%2BRC9+Addis+Ababa"
          target="_blank"
          rel="noopener"
        >
          Open in Maps
        </a>
        <RouterLink to="/menu" class="btn-outline">See Menu</RouterLink>
      </div>
    </section>

    <footer class="foot">
      <span class="foot-brand">the-spot</span>
      <span>Restaurant &amp; Bar · Addis Ababa</span>
    </footer>
  </div>
</template>

<style scoped>
.landing {
  min-height: 100vh;
  background: var(--bg-primary);
  color: var(--text-primary);
  overflow-x: hidden;
}

.nav {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 28px;
  max-width: 1100px;
  margin: 0 auto;
}

.nav-brand {
  font-family: var(--font-heading);
  font-size: 1.35rem;
  font-weight: 700;
  color: #fff;
  text-decoration: none;
  letter-spacing: 0.02em;
}

.nav-links {
  display: flex;
  gap: 22px;
}

.nav-links a {
  color: rgba(255, 255, 255, 0.88);
  text-decoration: none;
  font-size: 0.9rem;
  font-weight: 500;
  transition: color 0.2s ease;
}

.nav-links a:hover {
  color: var(--primary);
}

/* ── Hero ── */
.hero {
  position: relative;
  min-height: 92vh;
  display: flex;
  align-items: flex-end;
  justify-content: flex-start;
  padding: 0 28px 72px;
  color: #fff;
}

.hero-img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center 35%;
  animation: heroIn 1.1s ease both;
}

.hero-veil {
  position: absolute;
  inset: 0;
  background:
    linear-gradient(180deg, rgba(16, 14, 12, 0.35) 0%, rgba(16, 14, 12, 0.15) 40%, rgba(16, 14, 12, 0.78) 100%);
}

.hero-content {
  position: relative;
  z-index: 1;
  max-width: 640px;
  animation: rise 0.9s 0.15s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.eyebrow {
  font-size: 0.78rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: rgba(255, 255, 255, 0.75);
  margin-bottom: 12px;
  font-weight: 500;
}

.brand {
  font-family: var(--font-heading);
  font-size: clamp(3.4rem, 9vw, 5.4rem);
  font-weight: 700;
  line-height: 0.95;
  letter-spacing: -0.02em;
  margin-bottom: 14px;
  color: #fff;
}

.tagline {
  font-family: var(--font-heading);
  font-size: clamp(1.15rem, 2.5vw, 1.45rem);
  font-style: italic;
  color: var(--primary);
  margin-bottom: 28px;
}

.cta-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.btn-primary {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--primary);
  color: #1c1917;
  text-decoration: none;
  padding: 14px 22px;
  border-radius: var(--radius-md);
  font-weight: 700;
  font-size: 0.95rem;
  transition: background 0.2s ease, transform 0.2s ease;
}

.btn-primary:hover {
  background: var(--primary-hover);
  transform: translateY(-1px);
}

.btn-ghost {
  display: inline-flex;
  align-items: center;
  padding: 14px 22px;
  border-radius: var(--radius-md);
  border: 1px solid rgba(255, 255, 255, 0.35);
  color: #fff;
  text-decoration: none;
  font-weight: 600;
  font-size: 0.95rem;
  backdrop-filter: blur(6px);
  transition: border-color 0.2s ease, background 0.2s ease;
}

.btn-ghost:hover {
  border-color: var(--primary);
  background: rgba(255, 255, 255, 0.06);
}

/* ── Strip ── */
.strip {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1px;
  background: var(--border);
  border-bottom: 1px solid var(--border);
}

.strip-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  padding: 22px 24px;
  background: var(--bg-secondary);
}

.strip-item strong {
  display: block;
  font-family: var(--font-heading);
  font-size: 1.15rem;
  color: var(--text-primary);
}

.strip-item span {
  font-size: 0.8rem;
  color: var(--text-secondary);
}

.gold {
  color: var(--primary);
  flex-shrink: 0;
  margin-top: 3px;
}

/* ── About ── */
.about {
  display: grid;
  grid-template-columns: 1fr 1.15fr;
  gap: 48px;
  align-items: center;
  max-width: 1100px;
  margin: 0 auto;
  padding: 72px 28px;
}

.about-copy h2 {
  font-family: var(--font-heading);
  font-size: clamp(1.8rem, 3.5vw, 2.4rem);
  line-height: 1.15;
  margin-bottom: 16px;
  color: var(--text-primary);
}

.about-copy p {
  color: var(--text-secondary);
  font-size: 1.02rem;
  line-height: 1.65;
  margin-bottom: 22px;
  max-width: 36ch;
}

.text-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--primary);
  font-weight: 600;
  text-decoration: none;
  font-size: 0.95rem;
}

.text-link:hover {
  color: var(--primary-hover);
}

.about-visual {
  position: relative;
  min-height: 360px;
  overflow: hidden;
}

.about-visual img {
  width: 100%;
  height: 100%;
  min-height: 360px;
  object-fit: cover;
  display: block;
  animation: fadeSoft 1s ease both;
}

/* ── Visit ── */
.visit {
  text-align: center;
  padding: 64px 28px 72px;
  background: var(--bg-secondary);
  border-top: 1px solid var(--border);
}

.visit h2 {
  font-family: var(--font-heading);
  font-size: 2rem;
  margin-bottom: 8px;
}

.visit-sub {
  color: var(--text-secondary);
  margin-bottom: 24px;
}

.visit-actions {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 12px;
}

.btn-outline {
  display: inline-flex;
  align-items: center;
  padding: 14px 22px;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-active);
  color: var(--primary);
  text-decoration: none;
  font-weight: 700;
  font-size: 0.95rem;
  background: var(--bg-primary);
  transition: background 0.2s ease;
}

.btn-outline:hover {
  background: var(--primary-soft);
}

.foot {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 8px;
  padding: 22px 28px;
  border-top: 1px solid var(--border);
  font-size: 0.8rem;
  color: var(--text-muted);
  max-width: 1100px;
  margin: 0 auto;
}

.foot-brand {
  font-family: var(--font-heading);
  color: var(--primary);
  font-weight: 700;
  font-size: 1rem;
}

@keyframes heroIn {
  from { transform: scale(1.06); opacity: 0.7; }
  to { transform: scale(1); opacity: 1; }
}

@keyframes rise {
  from { opacity: 0; transform: translateY(28px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeSoft {
  from { opacity: 0; }
  to { opacity: 1; }
}

@media (max-width: 800px) {
  .strip {
    grid-template-columns: 1fr;
  }

  .about {
    grid-template-columns: 1fr;
    gap: 28px;
    padding: 48px 20px;
  }

  .about-visual,
  .about-visual img {
    min-height: 260px;
  }

  .hero {
    min-height: 88vh;
    padding: 0 20px 56px;
  }

  .nav {
    padding: 16px 20px;
  }
}
</style>
