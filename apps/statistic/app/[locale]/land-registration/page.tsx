import React from 'react'
import { useTranslations } from "next-intl"

function LandRegistration() {
  const t = useTranslations("common")
  return (
    <div>{t("sidebar.landRegistration")}</div>
  )
}

export default LandRegistration