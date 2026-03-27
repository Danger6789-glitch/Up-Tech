<template>
  <div>
    <section class="hero-visual">
      <img src="/img/sectors-hero.jpg" alt="Visuel abstrait secteurs" />
      <div class="hero-visual-content">
        <div class="container">
          <h1 class="hero-title" data-reveal="up">{{ t('sectors.title') }}</h1>
          <p class="hero-subtitle muted" data-reveal="up" data-reveal-delay="1">{{ t('sectors.subtitle') }}</p>
          <div class="hero-cta" data-reveal="up" data-reveal-delay="2">
            <NuxtLink class="btn" to="/contact">{{ t('sectors.final.cta') }}</NuxtLink>
            <NuxtLink class="btn btn-ghost" to="/expertises">{{ t('sectors.hero.ctaSecondary') }}</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="section" data-reveal="up">
      <h2>{{ t('sectors.approachTitle') }}</h2>
      <div class="grid-3">
        <div class="card" data-reveal="scale" data-reveal-delay="1">
          <div class="thumb thumb-wide">
            <img src="/img/sector-startup.jpg" alt="Startups" />
          </div>
          <h3>{{ t('sectors.s1.title') }}</h3>
          <p class="muted">{{ t('sectors.s1.desc') }}</p>
        </div>
        <div class="card" data-reveal="scale" data-reveal-delay="2">
          <div class="thumb thumb-wide">
            <img src="/img/sector-enterprise.jpg" alt="Entreprises & institutions" />
          </div>
          <h3>{{ t('sectors.s2.title') }}</h3>
          <p class="muted">{{ t('sectors.s2.desc') }}</p>
        </div>
        <div class="card" data-reveal="scale" data-reveal-delay="3">
          <div class="thumb thumb-wide">
            <img src="/img/sector-ecom.jpg" alt="E-commerce" />
          </div>
          <h3>{{ t('sectors.s3.title') }}</h3>
          <p class="muted">{{ t('sectors.s3.desc') }}</p>
        </div>
      </div>
    </section>

    <section class="section" data-reveal="fade">
      <h2>{{ t('sectors.adaptTitle') }}</h2>
      <div class="steps steps-4">
        <div class="card step" data-reveal="up" data-reveal-delay="1">
          <div class="step-num">01</div>
          <h3>{{ t('sectors.m1.title') }}</h3>
          <p class="muted">{{ t('sectors.m1.desc') }}</p>
        </div>
        <div class="card step" data-reveal="up" data-reveal-delay="2">
          <div class="step-num">02</div>
          <h3>{{ t('sectors.m2.title') }}</h3>
          <p class="muted">{{ t('sectors.m2.desc') }}</p>
        </div>
        <div class="card step" data-reveal="up" data-reveal-delay="3">
          <div class="step-num">03</div>
          <h3>{{ t('sectors.m3.title') }}</h3>
          <p class="muted">{{ t('sectors.m3.desc') }}</p>
        </div>
        <div class="card step" data-reveal="up" data-reveal-delay="4">
          <div class="step-num">04</div>
          <h3>{{ t('sectors.m4.title') }}</h3>
          <p class="muted">{{ t('sectors.m4.desc') }}</p>
        </div>
      </div>
    </section>

    <section class="cta-final" data-reveal="scale">
      <div class="card cta-card">
        <h2>{{ t('sectors.final.title') }}</h2>
        <p class="muted">{{ t('sectors.final.subtitle') }}</p>
        <NuxtLink class="btn" to="/contact">{{ t('sectors.final.cta') }}</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
const { t } = useI18n()

useHead({
  title: 'Secteurs — Up Tech Group',
  meta: [
    { name: 'description', content: 'Approche sectorielle globale : startups, institutions, e-commerce.' },
  ],
})
</script>
