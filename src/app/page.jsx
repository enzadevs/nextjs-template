import { useFormatter, useTranslations } from "next-intl"

import { LocaleSwitcher } from "@/components/nav/language-switcher"
import { ThemeToggle } from "@/components/nav/theme-toggle"
import { ToastDemo } from "@/components/nav/toast-demo"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"

export default function HomePage() {
  const t = useTranslations("HomePage")
  const format = useFormatter()

  return (
    <main className="mx-auto flex min-h-svh max-w-2xl flex-col gap-6 p-6">
      <header className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{t("title")}</h1>
        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <ThemeToggle />
        </div>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>{t("cardTitle")}</CardTitle>
          <CardDescription>{t("cardDescription")}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-wrap gap-2">
            <Badge>
              {format.number(1234567.89, {
                style: "currency",
                currency: "USD",
              })}
            </Badge>
            <Badge variant="secondary">
              {format.number(0.256, { style: "percent" })}
            </Badge>
          </div>
          <Input placeholder={t("inputPlaceholder")} />
          <ToastDemo />
        </CardContent>
      </Card>
    </main>
  )
}
