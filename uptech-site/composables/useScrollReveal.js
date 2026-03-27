/**
 * Observe les éléments [data-reveal] : ajoute .is-visible à l'entrée, retire à la sortie.
 * L'animation se rejoue à chaque fois que l'élément redevient visible.
 */
export function useScrollReveal() {
  let observer = null

  function observe() {
    if (import.meta.server) return
    observer?.disconnect()
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          } else {
            entry.target.classList.remove('is-visible')
          }
        })
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    )
    nextTick(() => {
      document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    })
  }

  return { observe }
}
