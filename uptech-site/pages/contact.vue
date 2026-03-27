<template>
  <div>
    <section class="hero-visual">
      <img src="/img/contact-hero.jpg" alt="Visuel abstrait contact" />
      <div class="hero-visual-content">
        <div class="container">
          <h1 class="hero-title" data-reveal="up">{{ t('contact.title') }}</h1>
          <p class="hero-subtitle muted" data-reveal="up" data-reveal-delay="1">{{ t('contact.subtitle') }}</p>
          <div class="hero-cta" data-reveal="up" data-reveal-delay="2">
            <NuxtLink class="btn btn-ghost" to="/expertises">{{ t('contact.hero.ctaSecondary') }}</NuxtLink>
          </div>
        </div>
      </div>
    </section>

    <section class="section" data-reveal="up">
      <div class="contact-grid">
        <div class="card contact-card" data-reveal="right" data-reveal-delay="1">
          <h2 class="h3">{{ t('contact.infoTitle') }}</h2>
          <div class="info-row">
            <div class="info-label">{{ t('contact.infoEmailLabel') }}</div>
            <div class="info-value">
              <a class="link" href="mailto:sehouboariel@gmail.com">sehouboariel@gmail.com</a>
            </div>
          </div>
          <div class="info-row">
            <div class="info-label">{{ t('contact.infoLocationLabel') }}</div>
            <div class="info-value">{{ t('contact.infoLocationValue') }}</div>
          </div>
          <div class="note muted">{{ t('contact.note') }}</div>
          <div class="divider"></div>
          <h3 class="h4">{{ t('contact.expectTitle') }}</h3>
          <ul class="muted list">
            <li>{{ t('contact.expect1') }}</li>
            <li>{{ t('contact.expect2') }}</li>
            <li>{{ t('contact.expect3') }}</li>
          </ul>
        </div>

        <div class="card" data-reveal="left" data-reveal-delay="2">
          <h2 class="h3">{{ t('contact.formTitle') }}</h2>
          <p class="muted">{{ t('contact.formSubtitle') }}</p>
          <form class="form" action="https://formspree.io/f/mdaldgdb" method="POST">
            <label>{{ t('contact.formNameLabel') }}</label>
            <input name="name" required :placeholder="t('contact.formNamePH')" />
            <label>{{ t('contact.formEmailLabel') }}</label>
            <input type="email" name="email" required :placeholder="t('contact.formEmailPH')" />
            <label>{{ t('contact.formMsgLabel') }}</label>
            <textarea name="message" rows="7" required :placeholder="t('contact.formMsgPH')" />
            <input type="text" name="_gotcha" style="display:none" tabindex="-1" autocomplete="off" />
            <button class="btn" type="submit">{{ t('contact.formSubmit') }}</button>
            <p class="muted small">{{ t('contact.formHint') }}</p>
          </form>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const { t } = useI18n()

useHead({
  title: 'Contact — Up Tech Group',
  meta: [
    { name: 'description', content: 'Contactez Up Tech Group pour une demande de devis : nom, email, message.' },
  ],
})
</script>
