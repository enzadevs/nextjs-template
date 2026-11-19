"use server"

import { cookies } from "next/headers"

import { isLocale } from "@/src/i18n/config"

export async function setLocale(locale: string) {
  // server actions are public endpoints: never trust the argument
  if (!isLocale(locale)) return

  const store = await cookies()
  store.set("locale", locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  })
}
