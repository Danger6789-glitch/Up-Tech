<template>
  <div class="site-wrap">
    <a class="skip-link" href="#main">Aller au contenu</a>
    <header class="site-header">
      <div class="container header-inner">
        <NuxtLink class="brand" to="/" aria-label="Up Tech Group">
          <img src="/img/logo.svg" alt="Up Tech Group" class="brand-logo" />
          <span class="brand-name">Up Tech Group</span>
        </NuxtLink>

        <button
          class="nav-toggle"
          type="button"
          :aria-label="menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'"
          :aria-expanded="menuOpen"
          @click="menuOpen = !menuOpen"
        >
          <span class="nav-toggle-bar" />
          <span class="nav-toggle-bar" />
          <span class="nav-toggle-bar" />
        </button>

        <div class="nav-overlay" :class="{ 'nav-overlay-visible': menuOpen }" aria-hidden="true" @click="closeMenu" />

        <nav class="nav" :class="{ 'nav-open': menuOpen }" aria-label="Navigation principale">
          <NuxtLink to="/" :aria-current="route.path === '/' ? 'page' : undefined" @click="closeMenu">{{ t('nav.home') }}</NuxtLink>
          <NuxtLink to="/expertises" :aria-current="(route.path === '/expertises' || route.path.startsWith('/expertises/')) ? 'page' : undefined" @click="closeMenu">{{ t('nav.expertises') }}</NuxtLink>
          <NuxtLink to="/secteurs" :aria-current="route.path === '/secteurs' ? 'page' : undefined" @click="closeMenu">{{ t('nav.sectors') }}</NuxtLink>
          <NuxtLink to="/a-propos" :aria-current="route.path === '/a-propos' ? 'page' : undefined" @click="closeMenu">{{ t('nav.about') }}</NuxtLink>
          <NuxtLink to="/contact" class="btn btn-small" :aria-current="route.path === '/contact' ? 'page' : undefined" @click="closeMenu">{{ t('nav.contact') }}</NuxtLink>

          <button class="lang-toggle" type="button" aria-label="Changer de langue" @click="toggleLang">
            <span>{{ label }}</span>
          </button>
        </nav>
      </div>
    </header>

    <main id="main" class="container">
      <slot />
    </main>

    <button
      v-show="showBackToTop"
      class="back-to-top"
      type="button"
      aria-label="Revenir en haut de la page"
      @click="scrollToTop"
    >
      ↑
    </button>

    <footer class="site-footer">
      <div class="container footer-inner">
        <div class="footer-left">
          <strong>Up Tech Group</strong>
          <div class="muted">{{ t('footer.tagline') }}</div>
          <div class="muted">{{ t('footer.location') }}</div>
          <div class="footer-social">
            <a href="https://www.tiktok.com/@up.tech.group?_r=1&_t=ZN-94opMtZcx0A" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="TikTok">
              <svg class="footer-social-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
              </svg>
            </a>
            <a href="http://www.instagram.com/uptechgroup?igsh=eGZrcWtwbTJjMGx1&utm_source=qr" target="_blank" rel="noopener noreferrer" class="footer-social-link" aria-label="Instagram">
              <svg class="footer-social-icon" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
              </svg>
            </a>
          </div>
        </div>

        <div class="footer-right">
          <NuxtLink class="link" to="/contact">{{ t('footer.contact') }}</NuxtLink>
          <a class="link" href="mailto:contact@uptech-group.com">contact@uptech-group.com</a>
          <span class="muted">© {{ year }}</span>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
const { t, locale, setLocale, label } = useI18n()
const route = useRoute()
const { observe: observeReveal } = useScrollReveal()

const menuOpen = ref(false)
const showBackToTop = ref(false)
const year = ref(new Date().getFullYear())

onMounted(() => {
  year.value = new Date().getFullYear()
  observeReveal()
})
watch(() => route.path, () => {
  nextTick(observeReveal)
})

watch(menuOpen, (open) => {
  if (import.meta.client) {
    document.body.style.overflow = open ? 'hidden' : ''
  }
})

function closeMenu() {
  menuOpen.value = false
}

function toggleLang() {
  setLocale(locale.value === 'fr' ? 'en' : 'fr')
}

function scrollToTop() {
  if (import.meta.client) {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
}

function onScroll() {
  if (import.meta.client) {
    showBackToTop.value = window.scrollY > 350
  }
}

// Fermer le menu au resize si on repasse en desktop
let mq
onMounted(() => {
  mq = window.matchMedia('(min-width: 901px)')
  mq.addEventListener('change', onMatchMedia)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onUnmounted(() => {
  if (mq) mq.removeEventListener('change', onMatchMedia)
  if (import.meta.client) {
    window.removeEventListener('scroll', onScroll)
  }
})
function onMatchMedia(e) {
  if (e.matches) menuOpen.value = false
}
</script>
