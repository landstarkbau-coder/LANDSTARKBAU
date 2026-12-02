// app/[locale]/components/Header.tsx
'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useLocale, useTranslations } from 'next-intl'
import Image from 'next/image'
import { ThemeToggle } from './ThemeToggle'

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false)
  const [isMobileLanguageDropdownOpen, setIsMobileLanguageDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const mobileDropdownRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()
  const router = useRouter()
  const locale = useLocale()
  const t = useTranslations('header')

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setIsMobileMenuOpen(false)
    setIsMobileLanguageDropdownOpen(false)
  }, [pathname])

  // Click outside — desktop dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLanguageDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Click outside — mobile dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (mobileDropdownRef.current && !mobileDropdownRef.current.contains(event.target as Node)) {
        setIsMobileLanguageDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const switchLanguage = (newLocale: string) => {
    let newPathname = pathname
    if (pathname.startsWith(`/${locale}`)) {
      newPathname = pathname.replace(`/${locale}`, `/${newLocale}`)
    } else {
      newPathname = `/${newLocale}${pathname}`
    }
    router.push(newPathname)
    setIsLanguageDropdownOpen(false)
    setIsMobileLanguageDropdownOpen(false)
    setIsMobileMenuOpen(false)
  }

  const navItems = [
    { name: t('projects'), href: `/${locale}/projects`, type: 'link' },
    { name: t('services'), href: `/${locale}#services`, type: 'anchor' },
    { name: t('ourProcess'), href: `/${locale}/cleaning`, type: 'anchor' },
    { name: t('aboutUs'), href: `/${locale}#about-us`, type: 'anchor' },
    { name: t('testimonials'), href: `/${locale}#testimonials`, type: 'anchor' },
    { name: t('faq'), href: `/${locale}#faq`, type: 'anchor' },
    { name: t('contact'), href: `/${locale}#contact`, type: 'anchor' },
  ]

  const languages = [
    { code: 'de', label: 'DE', fullLabel: 'Deutsch' },
    { code: 'en', label: 'EN', fullLabel: 'English' },
    { code: 'uk', label: 'UA', fullLabel: 'Українська' },
    { code: 'ru', label: 'RU', fullLabel: 'Русский' },
  ]

  const currentLanguage = languages.find(lang => lang.code === locale) || languages[0]

  return (
    <>
      {/* Зовнішній фіксований контейнер: відступи зверху та з боків */}
      <div className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-5 md:px-8 lg:px-12 xl:px-24 pt-2 sm:pt-3 pointer-events-none">
        {/* Плашка шапки */}
        <header
          className={`
            pointer-events-auto py-1 mx-auto transition-all duration-500 ease-in-out
            rounded-2xl border border-line bg-surface
            ${
              isScrolled
                ? 'shadow-xl  bg-surface/95 backdrop-blur-md'
                : 'shadow-md '
            }
          `}
        >
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between">

              {/* Логотип */}
              <Link
                href={`/${locale}`}
                className="group relative z-10 flex items-center"
              >
                <div className="relative w-[300px] h-[63px] max-[500px]:w-[225px] max-[500px]:h-[51px]">
                  <Image
                    src="/LANDSTARKBAULOGO.svg"
                    alt="LandStarkBau Logo"
                    className="object-contain"
                    fill
                    priority
                  />
                </div>
              </Link>

              {/* Десктопна навігація */}
              <nav className="hidden xl:flex items-center gap-1 lg:gap-2">
                {navItems.map((item) => {
                  const isActive =
                    pathname === item.href ||
                    (item.href.includes('#') && pathname === `/${locale}`)

                  const textColor = isActive
                    ? 'text-ink'
                    : 'text-ink-2 hover:text-ink'

                  const lineColor = isActive
                    ? 'bg-ink'
                    : 'bg-ink-muted'

                  if (item.type === 'anchor') {
                    return (
                      <a
                        key={item.name}
                        href={item.href}
                        className={`relative px-3 lg:px-4 py-2 text-sm tracking-wider transition-all duration-300 ${textColor} group`}
                      >
                        {item.name}
                        <span
                          className={`absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 ${lineColor} rounded-full transition-all duration-300 group-hover:w-6`}
                        />
                      </a>
                    )
                  }

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`relative px-3 lg:px-4 py-2 text-sm tracking-wider transition-all duration-300 ${textColor} group`}
                    >
                      {item.name}
                      {isActive && (
                        <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-ink-2 rounded-full" />
                      )}
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-ink-muted rounded-full transition-all duration-300 group-hover:w-6" />
                    </Link>
                  )
                })}
              </nav>

              {/* Десктоп: перемикач теми + дропдаун мови */}
              <div className="hidden xl:flex items-center gap-3">
                {/* Перемикач теми */}
                <ThemeToggle />

                {/* Дропдаун мови */}
                <div className="relative" ref={dropdownRef}>
                  <button
                    onClick={() => setIsLanguageDropdownOpen(!isLanguageDropdownOpen)}
                    className="flex items-center gap-2 px-3 py-2 text-sm border rounded-lg border-line-strong hover:border-ink text-ink-2 hover:text-ink bg-surface-card transition-all duration-300"
                  >
                    <span>{currentLanguage.label}</span>
                    <svg
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isLanguageDropdownOpen ? 'rotate-180' : ''
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {isLanguageDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-40 rounded-xl border border-line bg-surface-card shadow-2xl overflow-hidden z-20">
                      {languages.map((lang) => (
                        <button
                          key={lang.code}
                          onClick={() => switchLanguage(lang.code)}
                          className={`w-full px-4 py-2.5 text-sm text-left transition-colors ${
                            locale === lang.code
                              ? 'text-ink bg-surface-2'
                              : 'text-ink-2 hover:bg-surface-2'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="font-medium">{lang.label}</span>
                            <span className="text-ink-muted">{lang.fullLabel}</span>
                            {locale === lang.code && (
                              <svg
                                className="w-4 h-4 text-success ml-auto"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Бургер */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="xl:hidden relative z-10 w-10 h-10 flex flex-col items-center justify-center gap-1.5 group"
                aria-label="Menu"
              >
                <span
                  className={`w-6 h-0.5 bg-ink transition-all duration-300 ${
                    isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''
                  }`}
                />
                <span
                  className={`w-6 h-0.5 bg-ink transition-all duration-300 ${
                    isMobileMenuOpen ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`w-6 h-0.5 bg-ink transition-all duration-300 ${
                    isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''
                  }`}
                />
              </button>

            </div>
          </div>
        </header>
      </div>

      {/* МОБІЛЬНЕ МЕНЮ */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-500 ease-in-out xl:hidden bg-surface-overlay ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center min-h-screen gap-6 p-8">

          <nav className="flex flex-col items-center gap-4 w-full max-w-xs pt-8">

            {/* Мобільний: перемикач теми + дропдаун мови */}
            <div className="flex items-center justify-center gap-5 w-full py-2">
              {/* Перемикач теми */}
              <ThemeToggle />

              {/* Дропдаун мови */}
              <div className="relative" ref={mobileDropdownRef}>
                <button
                  onClick={() => setIsMobileLanguageDropdownOpen(!isMobileLanguageDropdownOpen)}
                  className="flex items-center gap-2 px-3 py-2 text-sm border rounded-lg border-line-strong hover:border-ink text-ink-2 hover:text-ink bg-surface-card transition-all duration-300"
                >
                  <span>{currentLanguage.label}</span>
                  <svg
                    className={`w-4 h-4 transition-transform duration-300 ${
                      isMobileLanguageDropdownOpen ? 'rotate-180' : ''
                    }`}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {isMobileLanguageDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-40 rounded-xl border border-line bg-surface-card shadow-2xl overflow-hidden z-50">
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => switchLanguage(lang.code)}
                        className={`w-full px-4 py-2.5 text-sm text-left transition-colors ${
                          locale === lang.code
                            ? 'text-ink bg-surface-2'
                            : 'text-ink-2 hover:bg-surface-2'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="font-medium">{lang.label}</span>
                          <span className="text-ink-muted">{lang.fullLabel}</span>
                          {locale === lang.code && (
                            <svg
                              className="w-4 h-4 text-success ml-auto"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Навігація */}
            {navItems.map((item, idx) => {
              const textColor = 'text-ink-2 hover:text-ink'

              if (item.type === 'anchor') {
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`w-full text-center py-3 text-base tracking-wider transition-all duration-300 ${textColor}`}
                    style={{
                      animation: isMobileMenuOpen
                        ? `fadeInUp 0.4s ease-out ${idx * 0.05}s forwards`
                        : 'none',
                      opacity: 0,
                    }}
                  >
                    {item.name}
                  </a>
                )
              }
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`w-full text-center py-3 text-base tracking-wider transition-all duration-300 ${textColor}`}
                  style={{
                    animation: isMobileMenuOpen
                      ? `fadeInUp 0.4s ease-out ${idx * 0.05}s forwards`
                      : 'none',
                    opacity: 0,
                  }}
                >
                  {item.name}
                </Link>
              )
            })}
          </nav>

        </div>
      </div>
    </>
  )
}