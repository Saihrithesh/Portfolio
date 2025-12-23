import { useState, useEffect } from 'react'

export const useScrollSpy = (sectionIds = []) => {
  const [activeSection, setActiveSection] = useState(sectionIds[0] || null)

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100

      for (const id of sectionIds) {
        const element = document.getElementById(id)
        if (!element) continue

        const { offsetTop, offsetHeight } = element
        const elementBottom = offsetTop + offsetHeight

        if (scrollPosition >= offsetTop && scrollPosition < elementBottom) {
          setActiveSection(id)
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [sectionIds])

  return activeSection
}
