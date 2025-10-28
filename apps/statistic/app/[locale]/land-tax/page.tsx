import React from 'react'
import {useTranslations} from "next-intl"

function LandTax() {
  const t=useTranslations("common")
  return (
    <div>{t("title")}</div>
  )
}

export default LandTax