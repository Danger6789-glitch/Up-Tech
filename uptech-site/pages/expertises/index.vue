<template>
  <div>
    <section class="page-hero" data-reveal="up">
      <h1 class="page-title">{{ t('expHub.title') }}</h1>
      <p class="muted">{{ t('expHub.subtitle') }}</p>
    </section>

    <section class="section" id="web" data-reveal="up">
      <div class="split">
        <div>
          <h2>{{ t('expHub.web.title') }}</h2>
          <p class="muted">{{ t('expHub.web.desc') }}</p>
          <div class="pill-row">
            <span class="pill">{{ t('expHub.web.p1') }}</span>
            <span class="pill">{{ t('expHub.web.p2') }}</span>
            <span class="pill">{{ t('expHub.web.p3') }}</span>
          </div>
          <NuxtLink class="btn btn-small" to="/expertises/architecture-developpement-web">{{ t('expHub.cta') }}</NuxtLink>
        </div>
        <div class="card">
          <h3 class="h4">{{ t('expHub.web.boxTitle') }}</h3>
          <ul class="muted list">
            <li>{{ t('expHub.web.box1') }}</li>
            <li>{{ t('expHub.web.box2') }}</li>
            <li>{{ t('expHub.web.box3') }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section" id="acquisition" data-reveal="up">
      <div class="split">
        <div>
          <h2>{{ t('expHub.acq.title') }}</h2>
          <p class="muted">{{ t('expHub.acq.desc') }}</p>
          <div class="pill-row">
            <span class="pill">{{ t('expHub.acq.p1') }}</span>
            <span class="pill">{{ t('expHub.acq.p2') }}</span>
            <span class="pill">{{ t('expHub.acq.p3') }}</span>
          </div>
          <NuxtLink class="btn btn-small" to="/expertises/acquisition-digitale">{{ t('expHub.cta') }}</NuxtLink>
        </div>
        <div class="card">
          <h3 class="h4">{{ t('expHub.acq.boxTitle') }}</h3>
          <ul class="muted list">
            <li>{{ t('expHub.acq.box1') }}</li>
            <li>{{ t('expHub.acq.box2') }}</li>
            <li>{{ t('expHub.acq.box3') }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section" id="automation" data-reveal="up">
      <div class="split">
        <div>
          <h2>{{ t('expHub.auto.title') }}</h2>
          <p class="muted">{{ t('expHub.auto.desc') }}</p>
          <div class="pill-row">
            <span class="pill">{{ t('expHub.auto.p1') }}</span>
            <span class="pill">{{ t('expHub.auto.p2') }}</span>
            <span class="pill">{{ t('expHub.auto.p3') }}</span>
          </div>
          <NuxtLink class="btn btn-small" to="/expertises/automatisation-digitalisation">{{ t('expHub.cta') }}</NuxtLink>
        </div>
        <div class="card">
          <h3 class="h4">{{ t('expHub.auto.boxTitle') }}</h3>
          <ul class="muted list">
            <li>{{ t('expHub.auto.box1') }}</li>
            <li>{{ t('expHub.auto.box2') }}</li>
            <li>{{ t('expHub.auto.box3') }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="section" id="transformation" data-reveal="up">
      <div class="split">
        <div>
          <h2>{{ t('expHub.transfo.title') }}</h2>
          <p class="muted">{{ t('expHub.transfo.desc') }}</p>
          <div class="pill-row">
            <span class="pill">{{ t('expHub.transfo.p1') }}</span>
            <span class="pill">{{ t('expHub.transfo.p2') }}</span>
            <span class="pill">{{ t('expHub.transfo.p3') }}</span>
          </div>
          <NuxtLink class="btn btn-small" to="/expertises/transformation-digitale-conseil">{{ t('expHub.cta') }}</NuxtLink>
        </div>
        <div class="card">
          <h3 class="h4">{{ t('expHub.transfo.boxTitle') }}</h3>
          <ul class="muted list">
            <li>{{ t('expHub.transfo.box1') }}</li>
            <li>{{ t('expHub.transfo.box2') }}</li>
            <li>{{ t('expHub.transfo.box3') }}</li>
          </ul>
        </div>
      </div>
    </section>

    <section class="cta-final" data-reveal="scale">
      <div class="card cta-card">
        <h2>{{ t('expHub.final.title') }}</h2>
        <p class="muted">{{ t('expHub.final.subtitle') }}</p>
        <NuxtLink class="btn" to="/contact">{{ t('expHub.final.cta') }}</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
const { t } = useI18n()

useHead({
  title: 'Expertises — Up Tech Group',
  meta: [
    { name: 'description', content: 'Nos expertises : web, acquisition digitale, automatisation, transformation digitale & conseil.' },
  ],
})
</script>
