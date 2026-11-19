"use client"

import { useTranslations } from "next-intl"
import { toast } from "sonner"

import { Button } from "@/components/ui/button"

export function ToastDemo() {
  const t = useTranslations("HomePage")

  return (
    <Button
      variant="secondary"
      onClick={() => toast.success(t("toastMessage"))}
    >
      {t("toastButton")}
    </Button>
  )
}
