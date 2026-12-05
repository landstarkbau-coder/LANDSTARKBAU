// app/[locale]/agb/AgbClient.tsx
'use client'

import { useLocale } from 'next-intl'
import Link from 'next/link'

export default function AgbClient() {
  const locale = useLocale()

  const content = {
    de: {
      title: 'Allgemeine Geschäftsbedingungen',
      subtitle: 'AGB',
      intro: 'Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Verträge, Lieferungen und Leistungen von LANDSTARKBAU (Inhaber: Viacheslav Chaikovskyi, Kölnstraße 502, 53117 Bonn).',
      scope: 'Geltungsbereich',
      scopeText: 'Diese Allgemeinen Geschäftsbedingungen (AGB) gelten für alle Verträge, Lieferungen und Leistungen von LANDSTARKBAU (Inhaber: Viacheslav Chaikovskyi, Kölnstraße 502, 53117 Bonn). Abweichende Bedingungen des Kunden werden nicht anerkannt, sofern wir ihrer Geltung nicht ausdrücklich schriftlich zugestimmt haben. Gegenüber Verbrauchern (§ 13 BGB) gelten gesetzliche Schutzvorschriften vorrangig.',
      contract: 'Vertragsschluss und Angebote',
      contractText: 'Unsere Angebote sind freibleibend und unverbindlich, sofern nicht ausdrücklich etwas anderes vereinbart ist. Ein Vertrag kommt durch unsere schriftliche Auftragsbestätigung, Unterzeichnung eines Angebots oder durch Beginn der Leistungsausführung zustande.',
      prices: 'Preise und Zahlungsbedingungen',
      pricesText: 'Alle Preise verstehen sich in Euro zuzüglich der gesetzlichen Umsatzsteuer, soweit diese anfällt. Rechnungen sind, sofern nichts anderes vereinbart ist, innerhalb von 14 Tagen nach Rechnungsdatum ohne Abzug zahlbar. Bei größeren Aufträgen sind angemessene Abschlagszahlungen nach Baufortschritt zulässig.',
      execution: 'Ausführung der Leistungen und Mitwirkungspflichten',
      executionText: 'Die Ausführung der Leistungen erfolgt fachgerecht nach den allgemein anerkannten Regeln der Technik. Der Kunde sorgt rechtzeitig für die erforderlichen Voraussetzungen vor Ort (z. B. Zugang zum Grundstück, Strom- und Wasseranschluss sowie etwaige behördliche Genehmigungen, soweit nicht anders vereinbart). Änderungen des Leistungsumfangs bedürfen der Abstimmung; daraus resultierende Mehr- oder Minderkosten sowie Terminanpassungen werden fair berechnet.',
      warranty: 'Abnahme und Gewährleistung',
      warrantyText: 'Nach Fertigstellung der Leistung erfolgt die Abnahme durch den Kunden. Die Gewährleistungsfrist richtet sich nach den gesetzlichen Bestimmungen (regelmäßig 2 Jahre bzw. bei Bauwerken nach den einschlägigen gesetzlichen Fristen ab Abnahme). Bei berechtigten Mängeln steht uns zunächst das Recht auf Nacherfüllung (Nachbesserung oder Ersatzlieferung) zu.',
      liability: 'Haftung',
      liabilityText: 'Wir haften unbeschränkt für Vorsatz und grobe Fahrlässigkeit sowie für Schäden aus der Verletzung des Lebens, des Körpers oder der Gesundheit. Bei leicht fahrlässiger Verletzung wesentlicher Vertragspflichten (Kardinalpflichten) ist die Haftung auf den vertragstypischen, vorhersehbaren Schaden begrenzt. Im Übrigen ist die Haftung für leichte Fahrlässigkeit ausgeschlossen.',
      final: 'Schlussbestimmungen',
      finalText: 'Es gilt das Recht der Bundesrepublik Deutschland. Erfüllungsort und Gerichtsstand ist der Sitz der LANDSTARKBAU in Bonn.',
      back: 'Zurück zur Startseite'
    }
  }

  const t = content[locale as keyof typeof content] || content.de

  // Список секцій — щоб не дублювати JSX 7 разів
  const sections = [
    { heading: t.scope, text: t.scopeText },
    { heading: t.contract, text: t.contractText },
    { heading: t.prices, text: t.pricesText },
    { heading: t.execution, text: t.executionText },
    { heading: t.warranty, text: t.warrantyText },
    { heading: t.liability, text: t.liabilityText },
    { heading: t.final, text: t.finalText },
  ]

  return (
    <main className="min-h-screen pt-32 pb-20 bg-surface">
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
            <p className="text-sm leading-relaxed text-ink-2">{t.intro}</p>

            {sections.map((section, idx) => (
              <div key={idx}>
                <h3 className="text-lg font-semibold mb-2 text-ink">{section.heading}</h3>
                <p className="text-sm leading-relaxed text-ink-2">{section.text}</p>
              </div>
            ))}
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