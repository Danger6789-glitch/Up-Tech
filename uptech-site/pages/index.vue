<template>
  <div>
    <section class="hero-visual hero-visual--gradient">
      <div class="hero-visual-content">
        <div class="container">
          <p class="kicker" data-reveal="up" data-reveal-delay="1">{{ t('home.kicker') }}</p>
          <h1 class="hero-title" data-reveal="up" data-reveal-delay="2">{{ t('home.title') }}</h1>
          <p class="hero-subtitle muted" data-reveal="up" data-reveal-delay="3">{{ t('home.subtitle') }}</p>
          <div class="hero-cta" data-reveal="up" data-reveal-delay="4">
            <NuxtLink class="btn" to="/contact">{{ t('home.ctaPrimary') }}</NuxtLink>
            <NuxtLink class="btn btn-ghost" to="/expertises">{{ t('home.ctaSecondary') }}</NuxtLink>
          </div>
          <div class="hero-metrics">
            <div class="card" data-reveal="scale" data-reveal-delay="1">
              <div class="metric-label">{{ t('home.metric1.label') }}</div>
              <div class="metric-value">{{ t('home.metric1.value') }}</div>
              <div class="muted metric-note">{{ t('home.metric1.note') }}</div>
            </div>
            <div class="card" data-reveal="scale" data-reveal-delay="2">
              <div class="metric-label">{{ t('home.metric2.label') }}</div>
              <div class="metric-value">{{ t('home.metric2.value') }}</div>
              <div class="muted metric-note">{{ t('home.metric2.note') }}</div>
            </div>
            <div class="card" data-reveal="scale" data-reveal-delay="3">
              <div class="metric-label">{{ t('home.metric3.label') }}</div>
              <div class="metric-value">{{ t('home.metric3.value') }}</div>
              <div class="muted metric-note">{{ t('home.metric3.note') }}</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" data-reveal="up">
      <div class="section-head">
        <h2>{{ t('benefits.title') }}</h2>
        <p class="muted">{{ t('benefits.subtitle') }}</p>
      </div>
      <div class="grid-3">
        <div class="card" data-reveal="up" data-reveal-delay="1">
          <h3>{{ t('benefits.b1.title') }}</h3>
          <p class="muted">{{ t('benefits.b1.desc') }}</p>
        </div>
        <div class="card" data-reveal="up" data-reveal-delay="2">
          <h3>{{ t('benefits.b2.title') }}</h3>
          <p class="muted">{{ t('benefits.b2.desc') }}</p>
        </div>
        <div class="card" data-reveal="up" data-reveal-delay="3">
          <h3>{{ t('benefits.b3.title') }}</h3>
          <p class="muted">{{ t('benefits.b3.desc') }}</p>
        </div>
      </div>
    </section>

    <section class="section" data-reveal="fade">
      <div class="section-head">
        <h2>{{ t('home.expertises.title') }}</h2>
        <p class="muted">{{ t('home.expertises.subtitle') }}</p>
      </div>
      <div class="grid-2">
        <NuxtLink class="tile card" to="/expertises/architecture-developpement-web" data-reveal="right" data-reveal-delay="1">
          <div class="card-media">
            <div class="thumb">
              <img src="/img/exp-web.jpg" alt="Web abstrait" />
            </div>
            <div>
              <h3>{{ t('home.expertises.web.title') }}</h3>
              <p class="muted">{{ t('home.expertises.web.desc') }}</p>
              <span class="arrow-link">{{ t('home.expertises.learn') }}</span>
            </div>
          </div>
        </NuxtLink>
        <NuxtLink class="tile card" to="/expertises/acquisition-digitale" data-reveal="left" data-reveal-delay="2">
          <div class="card-media">
            <div class="thumb">
              <img src="/img/exp-acq.jpg" alt="Acquisition abstraite" />
            </div>
            <div>
              <h3>{{ t('home.expertises.acq.title') }}</h3>
              <p class="muted">{{ t('home.expertises.acq.desc') }}</p>
              <span class="arrow-link">{{ t('home.expertises.learn') }}</span>
            </div>
          </div>
        </NuxtLink>
        <NuxtLink class="tile card" to="/expertises/automatisation-digitalisation" data-reveal="right" data-reveal-delay="3">
          <div class="card-media">
            <div class="thumb">
              <img src="/img/exp-auto.jpg" alt="Automatisation abstraite" />
            </div>
            <div>
              <h3>{{ t('home.expertises.auto.title') }}</h3>
              <p class="muted">{{ t('home.expertises.auto.desc') }}</p>
              <span class="arrow-link">{{ t('home.expertises.learn') }}</span>
            </div>
          </div>
        </NuxtLink>
        <NuxtLink class="tile card" to="/expertises/transformation-digitale-conseil" data-reveal="left" data-reveal-delay="4">
          <div class="card-media">
            <div class="thumb">
              <img src="/img/exp-transfo.jpg" alt="Conseil abstrait" />
            </div>
            <div>
              <h3>{{ t('home.expertises.transfo.title') }}</h3>
              <p class="muted">{{ t('home.expertises.transfo.desc') }}</p>
              <span class="arrow-link">{{ t('home.expertises.learn') }}</span>
            </div>
          </div>
        </NuxtLink>
      </div>
    </section>

    <section class="section" data-reveal="up">
      <div class="section-head">
        <h2>{{ t('home.sectors.title') }}</h2>
        <p class="muted">{{ t('home.sectors.subtitle') }}</p>
      </div>
      <div class="grid-3">
        <div class="card sector" data-reveal="scale" data-reveal-delay="1">
          <h3>{{ t('home.sectors.startups.title') }}</h3>
          <p class="muted">{{ t('home.sectors.startups.desc') }}</p>
        </div>
        <div class="card sector" data-reveal="scale" data-reveal-delay="2">
          <h3>{{ t('home.sectors.enterprise.title') }}</h3>
          <p class="muted">{{ t('home.sectors.enterprise.desc') }}</p>
        </div>
        <div class="card sector" data-reveal="scale" data-reveal-delay="3">
          <h3>{{ t('home.sectors.ecom.title') }}</h3>
          <p class="muted">{{ t('home.sectors.ecom.desc') }}</p>
        </div>
      </div>
      <div class="inline-cta">
        <NuxtLink class="link" to="/secteurs">{{ t('home.sectors.cta') }}</NuxtLink>
      </div>
    </section>

    <section class="section" data-reveal="fade">
      <div class="section-head">
        <h2>{{ t('home.method.title') }}</h2>
        <p class="muted">{{ t('home.method.subtitle') }}</p>
      </div>
      <div class="steps">
        <div class="card step" data-reveal="up" data-reveal-delay="1">
          <div class="step-num">01</div>
          <h3>{{ t('home.method.s1.title') }}</h3>
          <p class="muted">{{ t('home.method.s1.desc') }}</p>
        </div>
        <div class="card step" data-reveal="up" data-reveal-delay="2">
          <div class="step-num">02</div>
          <h3>{{ t('home.method.s2.title') }}</h3>
          <p class="muted">{{ t('home.method.s2.desc') }}</p>
        </div>
        <div class="card step" data-reveal="up" data-reveal-delay="3">
          <div class="step-num">03</div>
          <h3>{{ t('home.method.s3.title') }}</h3>
          <p class="muted">{{ t('home.method.s3.desc') }}</p>
        </div>
        <div class="card step" data-reveal="up" data-reveal-delay="4">
          <div class="step-num">04</div>
          <h3>{{ t('home.method.s4.title') }}</h3>
          <p class="muted">{{ t('home.method.s4.desc') }}</p>
        </div>
      </div>
    </section>

    <section class="section" data-reveal="up">
      <div class="section-head">
        <h2>{{ t('home.faq.title') }}</h2>
        <p class="muted">{{ t('home.faq.subtitle') }}</p>
      </div>
      <div class="faq">
        <details class="card" open data-reveal="fade" data-reveal-delay="1">
          <summary>{{ t('home.faq.q1') }}</summary>
          <p class="muted">{{ t('home.faq.a1') }}</p>
        </details>
        <details class="card" data-reveal="fade" data-reveal-delay="2">
          <summary>{{ t('home.faq.q2') }}</summary>
          <p class="muted">{{ t('home.faq.a2') }}</p>
        </details>
        <details class="card" data-reveal="fade" data-reveal-delay="3">
          <summary>{{ t('home.faq.q3') }}</summary>
          <p class="muted">{{ t('home.faq.a3') }}</p>
        </details>
        <details class="card" data-reveal="fade" data-reveal-delay="4">
          <summary>{{ t('home.faq.q4') }}</summary>
          <p class="muted">{{ t('home.faq.a4') }}</p>
        </details>
        <details class="card" data-reveal="fade" data-reveal-delay="5">
          <summary>{{ t('home.faq.q5') }}</summary>
          <p class="muted">{{ t('home.faq.a5') }}</p>
        </details>
      </div>
    </section>

    <section class="cta-final" data-reveal="scale">
      <div class="card cta-card">
        <h2>{{ t('home.final.title') }}</h2>
        <p class="muted">{{ t('home.final.subtitle') }}</p>
        <NuxtLink class="btn" to="/contact">{{ t('home.final.cta') }}</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
const { t } = useI18n()

useHead({
  title: 'Up Tech Group — Transformation digitale',
  meta: [
    { name: 'description', content: 'Up Tech Group accompagne les organisations dans leur transformation digitale : web, acquisition, automatisation et conseil.' },
  ],
})
</script>
