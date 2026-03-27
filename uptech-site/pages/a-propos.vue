<template>
  <div>
    <section class="hero-visual">
      <img src="/img/about-hero.jpg" alt="Visuel abstrait corporate" />
      <div class="hero-visual-content">
        <div class="container">
          <h1 class="hero-title" data-reveal="up">{{ t('about.title') }}</h1>
          <p class="hero-subtitle muted" data-reveal="up" data-reveal-delay="1">{{ t('about.subtitle') }}</p>
          <div class="hero-cta" data-reveal="up" data-reveal-delay="2">
            <NuxtLink class="btn" to="/contact">{{ t('about.final.cta') }}</NuxtLink>
            <NuxtLink class="btn btn-ghost" to="/expertises">{{ t('about.hero.ctaSecondary') }}</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="section" data-reveal="fade">
      <h2>{{ t('about.visionTitle') }}</h2>
      <div class="card">
        <p class="muted">{{ t('about.visionText') }}</p>
      </div>
    </section>

    <section class="section" data-reveal="up">
      <h2>{{ t('about.missionTitle') }}</h2>
      <div class="grid-3">
        <div class="card" data-reveal="scale" data-reveal-delay="1">
          <strong>{{ t('about.m1t') }}</strong>
          <div class="muted">{{ t('about.m1d') }}</div>
        </div>
        <div class="card" data-reveal="scale" data-reveal-delay="2">
          <strong>{{ t('about.m2t') }}</strong>
          <div class="muted">{{ t('about.m2d') }}</div>
        </div>
        <div class="card" data-reveal="scale" data-reveal-delay="3">
          <strong>{{ t('about.m3t') }}</strong>
          <div class="muted">{{ t('about.m3d') }}</div>
        </div>
      </div>
    </section>

    <section class="section" data-reveal="up">
      <h2>{{ t('about.valuesTitle') }}</h2>
      <div class="grid-2">
        <div class="card" data-reveal="left" data-reveal-delay="1">
          <strong>{{ t('about.v1t') }}</strong>
          <div class="muted">{{ t('about.v1d') }}</div>
        </div>
        <div class="card" data-reveal="right" data-reveal-delay="2">
          <strong>{{ t('about.v2t') }}</strong>
          <div class="muted">{{ t('about.v2d') }}</div>
        </div>
        <div class="card" data-reveal="left" data-reveal-delay="3">
          <strong>{{ t('about.v3t') }}</strong>
          <div class="muted">{{ t('about.v3d') }}</div>
        </div>
        <div class="card" data-reveal="right" data-reveal-delay="4">
          <strong>{{ t('about.v4t') }}</strong>
          <div class="muted">{{ t('about.v4d') }}</div>
        </div>
      </div>
    </section>

    <section class="cta-final" data-reveal="scale">
      <div class="card cta-card">
        <h2>{{ t('about.final.title') }}</h2>
        <p class="muted">{{ t('about.final.subtitle') }}</p>
        <NuxtLink class="btn" to="/contact">{{ t('about.final.cta') }}</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
const { t } = useI18n()

useHead({
  title: 'À propos — Up Tech Group',
  meta: [
    { name: 'description', content: 'Mission, vision, valeurs et positionnement de Up Tech Group.' },
  ],
})
</script>
