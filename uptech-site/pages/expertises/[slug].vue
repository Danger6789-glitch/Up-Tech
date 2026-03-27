<template>
  <div v-if="config">
    <section class="hero-visual">
      <img :src="config.heroImg" :alt="t(config.kickerKey)" />
      <div class="hero-visual-content">
        <div class="container">
          <p class="kicker" data-reveal="up">{{ t(config.kickerKey) }}</p>
          <h1 class="hero-title" data-reveal="up" data-reveal-delay="1">{{ t(config.titleKey) }}</h1>
          <p class="hero-subtitle muted" data-reveal="up" data-reveal-delay="2">{{ t(config.subtitleKey) }}</p>
          <div class="hero-cta" data-reveal="up" data-reveal-delay="3">
            <NuxtLink class="btn" to="/contact">{{ t(config.ctaKey) }}</NuxtLink>
            <NuxtLink class="btn btn-ghost" to="/expertises">{{ t(config.ctaSecondaryKey) }}</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="section" data-reveal="up">
      <h2>{{ t(config.problemTitleKey) }}</h2>
      <div class="grid-3">
        <div class="card" data-reveal="scale" data-reveal-delay="1">
          <strong>{{ t(config.problemP1tKey) }}</strong>
          <div class="muted">{{ t(config.problemP1dKey) }}</div>
        </div>
        <div class="card" data-reveal="scale" data-reveal-delay="2">
          <strong>{{ t(config.problemP2tKey) }}</strong>
          <div class="muted">{{ t(config.problemP2dKey) }}</div>
        </div>
        <div class="card" data-reveal="scale" data-reveal-delay="3">
          <strong>{{ t(config.problemP3tKey) }}</strong>
          <div class="muted">{{ t(config.problemP3dKey) }}</div>
        </div>
      </div>
    </section>

    <section class="section" data-reveal="fade">
      <h2>{{ t(config.solutionTitleKey) }}</h2>
      <div class="card">
        <p class="muted">{{ t(config.solutionDescKey) }}</p>
        <div class="pill-row">
          <span class="pill">{{ t(config.solutionP1Key) }}</span>
          <span class="pill">{{ t(config.solutionP2Key) }}</span>
          <span class="pill">{{ t(config.solutionP3Key) }}</span>
          <span class="pill">{{ t(config.solutionP4Key) }}</span>
        </div>
      </div>
    </section>

    <section class="section" data-reveal="up">
      <h2>{{ t(config.methodTitleKey) }}</h2>
      <div class="steps steps-4">
        <div class="card step" data-reveal="up" data-reveal-delay="1">
          <div class="step-num">01</div>
          <h3>{{ t(config.methodS1tKey) }}</h3>
          <p class="muted">{{ t(config.methodS1dKey) }}</p>
        </div>
        <div class="card step" data-reveal="up" data-reveal-delay="2">
          <div class="step-num">02</div>
          <h3>{{ t(config.methodS2tKey) }}</h3>
          <p class="muted">{{ t(config.methodS2dKey) }}</p>
        </div>
        <div class="card step" data-reveal="up" data-reveal-delay="3">
          <div class="step-num">03</div>
          <h3>{{ t(config.methodS3tKey) }}</h3>
          <p class="muted">{{ t(config.methodS3dKey) }}</p>
        </div>
        <div class="card step" data-reveal="up" data-reveal-delay="4">
          <div class="step-num">04</div>
          <h3>{{ t(config.methodS4tKey) }}</h3>
          <p class="muted">{{ t(config.methodS4dKey) }}</p>
        </div>
      </div>
    </section>

    <section class="cta-final" data-reveal="scale">
      <div class="card cta-card">
        <h2>{{ t(config.finalTitleKey) }}</h2>
        <p class="muted">{{ t(config.finalSubtitleKey) }}</p>
        <NuxtLink class="btn" to="/contact">{{ t(config.finalCtaKey) }}</NuxtLink>
      </div>
    </section>
  </div>
  <div v-else>
    <section class="section">
      <h1>Expertise non trouvée</h1>
      <NuxtLink class="link" to="/expertises">Retour aux expertises</NuxtLink>
    </section>
  </div>
</template>

<script setup>
const { t } = useI18n()
const route = useRoute()
const slug = route.params.slug

const EXPERTISE_CONFIG = {
  'architecture-developpement-web': {
    prefix: 'expWeb',
    heroImg: '/img/exp-web.jpg',
  },
  'acquisition-digitale': {
    prefix: 'expAcq',
    heroImg: '/img/exp-acq.jpg',
  },
  'automatisation-digitalisation': {
    prefix: 'expAuto',
    heroImg: '/img/exp-auto.jpg',
  },
  'transformation-digitale-conseil': {
    prefix: 'expTransfo',
    heroImg: '/img/exp-transfo.jpg',
  },
}

const config = computed(() => {
  const c = EXPERTISE_CONFIG[slug]
  if (!c) return null
  const p = c.prefix
  return {
    ...c,
    kickerKey: `${p}.kicker`,
    titleKey: `${p}.title`,
    subtitleKey: `${p}.subtitle`,
    ctaKey: `${p}.cta`,
    ctaSecondaryKey: `${p}.hero.ctaSecondary`,
    problemTitleKey: `${p}.problem.title`,
    problemP1tKey: `${p}.problem.p1t`,
    problemP1dKey: `${p}.problem.p1d`,
    problemP2tKey: `${p}.problem.p2t`,
    problemP2dKey: `${p}.problem.p2d`,
    problemP3tKey: `${p}.problem.p3t`,
    problemP3dKey: `${p}.problem.p3d`,
    solutionTitleKey: `${p}.solution.title`,
    solutionDescKey: `${p}.solution.desc`,
    solutionP1Key: `${p}.solution.p1`,
    solutionP2Key: `${p}.solution.p2`,
    solutionP3Key: `${p}.solution.p3`,
    solutionP4Key: `${p}.solution.p4`,
    methodTitleKey: `${p}.method.title`,
    methodS1tKey: `${p}.method.s1t`,
    methodS1dKey: `${p}.method.s1d`,
    methodS2tKey: `${p}.method.s2t`,
    methodS2dKey: `${p}.method.s2d`,
    methodS3tKey: `${p}.method.s3t`,
    methodS3dKey: `${p}.method.s3d`,
    methodS4tKey: `${p}.method.s4t`,
    methodS4dKey: `${p}.method.s4d`,
    finalTitleKey: `${p}.final.title`,
    finalSubtitleKey: `${p}.final.subtitle`,
    finalCtaKey: `${p}.final.cta`,
  }
})

const pageTitle = computed(() => config.value ? t(config.value.titleKey) : 'Expertise')
const pageDescription = computed(() => config.value ? t(config.value.subtitleKey) : '')

useHead({
  title: () => `${pageTitle.value} — Up Tech Group`,
  meta: () => [
    { name: 'description', content: pageDescription.value },
  ],
})

</script>
