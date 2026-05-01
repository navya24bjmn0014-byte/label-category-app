"use client"

import { useCallback, memo } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { SVGLiveConfig, CenterPanelText, LeftPanelText, RightPanelText } from "../types"

interface TextSectionEditorProps {
  config: SVGLiveConfig
  onChange: (section: keyof SVGLiveConfig, field: string, value: string) => void
}

const InputField = memo(function InputField({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div className="space-y-1.5">
      <Label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">{label}</Label>
      <Input
        className="h-9 sm:h-8 text-sm bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-700 focus:border-orange-500 focus:ring-orange-500/20"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
})

InputField.displayName = "InputField"

export function CenterPanelEditor({ config, onChange }: TextSectionEditorProps) {
  const handleChange = useCallback(
    (key: keyof CenterPanelText, value: string) => onChange("centerPanel", key, value),
    [onChange]
  )

  const fields: { key: keyof CenterPanelText; label: string }[] = [
    { key: "logoHindi", label: "Logo Hindi" },
    { key: "logoEnglish", label: "Logo English" },
    { key: "titleHindi", label: "Title Hindi (Curved)" },
    { key: "titleEnglish", label: "Title English (Atta)" },
    { key: "titleHindiSub", label: "Title Hindi Sub" },
    { key: "netWeightLabel", label: "Net Weight Label" },
    { key: "netWeightValue", label: "Net Weight Value" },
  ]

  return (
    <Card className="bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-800">
      <CardHeader className="pb-3 border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-100 to-amber-100 dark:from-orange-900/30 dark:to-amber-900/30 flex items-center justify-center">
            <svg className="w-4 h-4 text-orange-600 dark:text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5 5-5m0 0l5 5m-5-5v12" />
            </svg>
          </div>
          <CardTitle className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Center Panel (Hero)</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map(({ key, label }) => (
          <InputField
            key={key}
            label={label}
            value={config.centerPanel[key] as string}
            onChange={(value) => handleChange(key, value)}
          />
        ))}
      </CardContent>
    </Card>
  )
}

export function LeftPanelEditor({ config, onChange }: TextSectionEditorProps) {
  const handleChange = useCallback(
    (key: keyof LeftPanelText, value: string) => onChange("leftPanel", key, value),
    [onChange]
  )

  const fields: { key: keyof LeftPanelText; label: string }[] = [
    { key: "netWeight", label: "Net Weight Label" },
    { key: "netWeightValue", label: "Net Weight Value" },
    { key: "ingredients", label: "Ingredients Label" },
    { key: "ingredientsValue", label: "Ingredients Value" },
    { key: "mrpLabel", label: "MRP Label" },
    { key: "mrpNote", label: "MRP Note" },
    { key: "mrpUnit", label: "Unit Price Label" },
    { key: "mrpUnitNote", label: "Unit Price Note" },
    { key: "batchNo", label: "Batch No Label" },
    { key: "batchNoValue", label: "Batch No Value" },
    { key: "packedOn", label: "Packed On Label" },
    { key: "packedOnValue", label: "Packed On Value" },
    { key: "useBy", label: "Use By Label" },
    { key: "useByValue", label: "Use By Value" },
    { key: "manufacturerLabel", label: "Manufacturer Label" },
    { key: "companyName", label: "Company Name" },
    { key: "address", label: "Address" },
    { key: "fssaiLabel", label: "FSSAI Label" },
    { key: "fssaiLicNo", label: "FSSAI License No" },
    { key: "feedbackEmail", label: "Email" },
    { key: "feedbackWebsite", label: "Website" },
    { key: "feedbackPhone", label: "Phone" },
    { key: "feedbackWrite", label: "Write Address" },
    { key: "feedbackAddress1", label: "City Address" },
    { key: "storageInstructions", label: "Storage Label" },
    { key: "storageNote", label: "Storage Note" },
    { key: "disclaimer", label: "Disclaimer 1" },
    { key: "disclaimerNote", label: "Disclaimer 2" },
    { key: "disclaimerNote2", label: "Disclaimer 3" },
    { key: "footerNIAM", label: "Footer NIAM 1" },
    { key: "footerNIAM2", label: "Footer NIAM 2" },
    { key: "bottomText1", label: "Bottom Text" },
    { key: "bottomTextHindi", label: "Bottom Hindi" },
  ]

  return (
    <Card className="bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-800">
      <CardHeader className="pb-3 border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 flex items-center justify-center">
            <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 2H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <CardTitle className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Left Panel (Product Info)</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map(({ key, label }) => (
          <InputField
            key={key}
            label={label}
            value={config.leftPanel[key]}
            onChange={(value) => handleChange(key, value)}
          />
        ))}
      </CardContent>
    </Card>
  )
}

export function RightPanelEditor({ config, onChange }: TextSectionEditorProps) {
  const handleChange = useCallback(
    (key: keyof RightPanelText, value: string) => onChange("rightPanel", key, value),
    [onChange]
  )

  const fields: { key: keyof RightPanelText; label: string }[] = [
    { key: "headerCategory", label: "Header Category" },
    { key: "cat1Label", label: "Category 1" },
    { key: "cat2Label", label: "Category 2" },
    { key: "cat3Items", label: "Category 3 Items" },
    { key: "cat4Label", label: "Category 4" },
    { key: "cat4Items", label: "Category 4 Items" },
    { key: "cat5Label", label: "Category 5" },
    { key: "cat6Label", label: "Category 6" },
    { key: "cat6Items", label: "Category 6 Items" },
    { key: "cat7Label", label: "Category 7" },
    { key: "cat7Items", label: "Category 7 Items" },
    { key: "cat7Items2", label: "Category 7 Items 2" },
    { key: "cat7Items3", label: "Category 7 Items 3" },
    { key: "cat8Label", label: "Category 8" },
    { key: "cat8Items", label: "Category 8 Items" },
    { key: "footerCallout", label: "Footer Callout" },
    { key: "footerCalloutName", label: "Footer Name" },
  ]

  return (
    <Card className="bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-800">
      <CardHeader className="pb-3 border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 flex items-center justify-center">
            <svg className="w-4 h-4 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
          </div>
          <CardTitle className="text-base font-semibold text-zinc-900 dark:text-zinc-100">Right Panel (Products)</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
        {fields.map(({ key, label }) => (
          <InputField
            key={key}
            label={label}
            value={String(config.rightPanel[key] || "")}
            onChange={(value) => handleChange(key, value)}
          />
        ))}
      </CardContent>
    </Card>
  )
}