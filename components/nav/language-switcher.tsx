"use client"

import { useLocale } from "next-intl"
import { useTransition } from "react"

import { setLocale } from "@/src/app/actions"
import { Button } from "@/components/ui/button"
import { localeLabels, locales } from "@/src/i18n/config"

export function LocaleSwitcher() {
  const current = useLocale()
  const [pending, startTransition] = useTransition()

  return (
    <div className="flex gap-1">
      {locales.map((locale) => (
        <Button
          key={locale}
          size="sm"
          variant={locale === current ? "default" : "outline"}
          disabled={pending}
          aria-label={localeLabels[locale]}
          aria-pressed={locale === current}
          onClick={() =>
            startTransition(async () => {
              await setLocale(locale)
            })
          }
        >
          {locale.toUpperCase()}
        </Button>
      ))}
    </div>
  )
}
