import { I18N } from '~/data/i18n-messages.js'

export function useI18n() {
  const localeCookie = useCookie('lang', { default: () => 'fr', sameSite: 'lax' })
  const locale = useState('app-locale', () => localeCookie.value || 'fr')
  const initialized = useState('app-locale-init', () => false)

  if (!initialized.value) {
    if (import.meta.client) {
      const saved = localStorage.getItem('lang')
      if (saved === 'fr' || saved === 'en') {
        locale.value = saved
      } else {
        localStorage.setItem('lang', locale.value || 'fr')
      }
    }

    watch(
      locale,
      (lang) => {
        const safeLang = lang === 'en' ? 'en' : 'fr'
        localeCookie.value = safeLang
        if (import.meta.client) {
          localStorage.setItem('lang', safeLang)
        }
      },
      { immediate: true }
    )
    initialized.value = true
  }

  function t(key) {
    const lang = locale.value || 'fr'
    return (I18N[lang] && I18N[lang][key]) ? I18N[lang][key] : (I18N.fr && I18N.fr[key]) ? I18N.fr[key] : key
  }

  function setLocale(lang) {
    locale.value = lang === 'en' ? 'en' : 'fr'
  }

  const label = computed(() => (locale.value || 'fr').toUpperCase())

  return { t, locale, setLocale, label }
}
