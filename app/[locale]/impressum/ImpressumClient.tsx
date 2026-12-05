// app/[locale]/impressum/ImpressumClient.tsx
'use client'

import { useLocale } from 'next-intl'
import Link from 'next/link'

export default function ImpressumClient() {
  const locale = useLocale()

  const content = {
    de: {
      title: 'Impressum',
      subtitle: 'Angaben gemäß § 5 DDG',
      company: 'LANDSTARKBAU',
      owner: 'Inhaber: Viacheslav Chaikovskyi',
      address: 'Kölnstraße 502',
      city: '53117 Bonn',
      country: 'Deutschland',
      contactHeading: 'Kontakt:',
      phoneLabel: 'Telefon:',
      phone: '(+49) 160 110 10 30',
      emailLabel: 'E-Mail:',
      email: 'landstarkbau@gmail.com',
      note: 'Hinweis: Da es sich um ein Einzelunternehmen / Gewerbe handelt, entfällt die Angabe einer Handelsregisternummer. (Falls vorhanden, hier Steuernummer oder USt-IdNr. ergänzen.)',
      responsibleHeading: 'Verantwortlicher für die Datenverarbeitung',
      responsibleText: 'Verantwortlich im Sinne der Datenschutz-Grundverordnung (DSGVO) und sonstiger nationaler Datenschutzgesetze der Mitgliedstaaten sowie sonstiger datenschutzrechtlicher Bestimmungen ist:',
      supervisoryHeading: 'Zuständige Aufsichtsbehörde',
      supervisoryText: 'Die für uns zuständige Aufsichtsbehörde ist die Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW), Kavalleriestraße 2–4, 40213 Düsseldorf.',
      back: 'Zurück zur Startseite'
    }
  }

  const t = content[locale as keyof typeof content] || content.de

  return (
    <main className="min-h-screen pt-32 pb-20 bg-surface-2">
      <div className="container mx-auto px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24">

        <div className="mb-8">
          <Link
            href={`/${locale}`}
            className="text-sm text-ink-muted hover:text-ink transition-colors"
          >
            Startseite
          </Link>
          <span className="mx-2 text-line-strong">/</span>
          <span className="text-sm text-ink-2">{t.title}</span>
        </div>

        <div className="mb-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-2 text-ink">{t.title}</h1>
          <p className="text-lg text-ink-2">{t.subtitle}</p>
          <div className="w-16 h-px bg-line-strong mt-4" />
        </div>

        <div className="max-w-4xl backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-line bg-surface-card">
          <div className="space-y-6">

            {/* Anbieter / Impressumsangaben */}
            <div>
              <h2 className="text-xl font-bold mb-2 text-ink">{t.company}</h2>
              <p className="text-ink-2">{t.owner}</p>
              <p className="text-ink-2">{t.address}</p>
              <p className="text-ink-2">{t.city}</p>
              <p className="text-ink-2">{t.country}</p>
            </div>

            {/* Kontakt */}
            <div className="pt-4 border-t border-line">
              <h3 className="text-lg font-semibold mb-2 text-ink">{t.contactHeading}</h3>
              <p className="text-ink-2">
                {t.phoneLabel} {t.phone}
              </p>
              <p className="text-ink-2">
                {t.emailLabel} {t.email}
              </p>
            </div>

            {/* Hinweis Handelsregister / Steuernummer */}
            <div className="pt-4 border-t border-line">
              <p className="text-sm leading-relaxed text-ink-2">{t.note}</p>
            </div>

            {/* Verantwortlicher für die Datenverarbeitung */}
            <div className="pt-4 border-t border-line">
              <h3 className="text-lg font-semibold mb-2 text-ink">{t.responsibleHeading}</h3>
              <p className="text-sm leading-relaxed text-ink-2 mb-3">{t.responsibleText}</p>
              <p className="text-ink-2">{t.company}</p>
              <p className="text-ink-2">{t.owner}</p>
              <p className="text-ink-2">{t.address}</p>
              <p className="text-ink-2">{t.city}</p>
              <p className="text-ink-2">{t.country}</p>
              <p className="text-ink-2">
                {t.phoneLabel} {t.phone}
              </p>
              <p className="text-ink-2">
                {t.emailLabel} {t.email}
              </p>
            </div>

            {/* Aufsichtsbehörde */}
            <div className="pt-4 border-t border-line">
              <h3 className="text-lg font-semibold mb-2 text-ink">{t.supervisoryHeading}</h3>
              <p className="text-sm leading-relaxed text-ink-2">{t.supervisoryText}</p>
            </div>

          </div>
        </div>

        <div className="mt-8">
          <Link
            href={`/${locale}`}
            className="transition-colors flex items-center gap-2 text-ink-muted hover:text-ink"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            {t.back}
          </Link>
        </div>

      </div>
    </main>
  )
}