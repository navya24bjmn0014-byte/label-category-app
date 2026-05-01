"use client"

import { memo } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ColorSwatchPicker } from "./ColorSwatchPicker"
import type { SVGLiveConfig, BackgroundColors, LogoColors, AccentColors, TextColors } from "../types"

interface ColorSectionEditorProps {
  config: SVGLiveConfig
  onChange: (section: "background" | "logo" | "accent" | "text", field: string, value: string) => void
}

const ColorCard = memo(function ColorCard({
  title,
  icon,
  iconBg,
  children,
}: {
  title: string
  icon: React.ReactNode
  iconBg: string
  children: React.ReactNode
}) {
  return (
    <Card className="bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-800">
      <CardHeader className="pb-3 border-b border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center gap-2">
          <div className={iconBg}>{icon}</div>
          <CardTitle className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">{children}</CardContent>
    </Card>
  )
})

ColorCard.displayName = "ColorCard"

function BackgroundColorsEditor({ config, onChange }: ColorSectionEditorProps) {
  const fields: { key: keyof BackgroundColors; label: string }[] = [
    { key: "leftSeam", label: "Left Seam" },
    { key: "leftPanel", label: "Left Panel" },
    { key: "leftPanelTrim", label: "Left Panel Trim" },
    { key: "centerPanel", label: "Center Panel" },
    { key: "rightPanel", label: "Right Panel" },
    { key: "rightPanelTrim", label: "Right Panel Trim" },
    { key: "rightSeam", label: "Right Seam" },
    { key: "sidePanelBarYellow", label: "Side Panel Bar" },
  ]

  return (
    <ColorCard
      title="Background Colors"
      icon={
        <svg className="w-4 h-4 text-zinc-600 dark:text-zinc-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z" />
        </svg>
      }
      iconBg="w-8 h-8 rounded-lg bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center"
    >
      {fields.map(({ key, label }) => (
        <ColorSwatchPicker
          key={key}
          label={label}
          value={config.colors.background[key]}
          onChange={(color) => onChange("background", key, color)}
        />
      ))}
    </ColorCard>
  )
}

function LogoColorsEditor({ config, onChange }: ColorSectionEditorProps) {
  const fields: { key: keyof LogoColors; label: string }[] = [
    { key: "logoGradientTop", label: "Gradient Top" },
    { key: "logoGradientBottom", label: "Gradient Bottom" },
    { key: "logoSunrise", label: "Sunrise" },
    { key: "logoTextBlue", label: "Text Blue" },
    { key: "logoBorder", label: "Border" },
    { key: "logoDot", label: "Logo Dot" },
  ]

  return (
    <ColorCard
      title="Logo Colors"
      icon={
        <svg className="w-4 h-4 text-orange-600 dark:text-orange-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
        </svg>
      }
      iconBg="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-100 to-amber-100 dark:from-orange-900/30 dark:to-amber-900/30 flex items-center justify-center"
    >
      {fields.map(({ key, label }) => (
        <ColorSwatchPicker
          key={key}
          label={label}
          value={config.colors.logo[key]}
          onChange={(color) => onChange("logo", key, color)}
        />
      ))}
    </ColorCard>
  )
}

function AccentColorsEditor({ config, onChange }: ColorSectionEditorProps) {
  const fields: { key: keyof AccentColors; label: string }[] = [
    { key: "wheatGrain", label: "Wheat Grain" },
    { key: "wheatStroke", label: "Wheat Stroke" },
    { key: "wheatStalk", label: "Wheat Stalk" },
    { key: "diamondBg", label: "Diamond BG" },
    { key: "diamondBorder", label: "Diamond Border" },
    { key: "naturalBadge", label: "Natural Badge" },
    { key: "isoCircle", label: "ISO Circle" },
    { key: "isoInner", label: "ISO Inner" },
    { key: "isoTriangle", label: "ISO Triangle" },
    { key: "houseBadge", label: "House Badge" },
    { key: "houseRoof", label: "House Roof" },
    { key: "houseStroke", label: "House Stroke" },
    { key: "houseDoor", label: "House Door" },
    { key: "vegIcon", label: "Veg Icon" },
    { key: "vegIconFill", label: "Veg Icon Fill" },
  ]

  return (
    <ColorCard
      title="Accent & Badge Colors"
      icon={
        <svg className="w-4 h-4 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      }
      iconBg="w-8 h-8 rounded-lg bg-gradient-to-br from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 flex items-center justify-center"
    >
      {fields.map(({ key, label }) => (
        <ColorSwatchPicker
          key={key}
          label={label}
          value={config.colors.accent[key]}
          onChange={(color) => onChange("accent", key, color)}
        />
      ))}
    </ColorCard>
  )
}

function TextColorsEditor({ config, onChange }: ColorSectionEditorProps) {
  const fields: { key: keyof TextColors; label: string }[] = [
    { key: "mainText", label: "Main Text" },
    { key: "accentText", label: "Accent Text" },
    { key: "headerBox", label: "Header Box" },
    { key: "productCat", label: "Product Cat BG" },
    { key: "productCatText", label: "Product Cat Text" },
    { key: "fssaiStroke", label: "FSSAI Stroke" },
    { key: "niamCircle", label: "NIAM Circle" },
    { key: "niamPath", label: "NIAM Path" },
    { key: "calloutBg", label: "Callout BG" },
    { key: "footerBlue", label: "Footer Blue" },
  ]

  return (
    <ColorCard
      title="Text & Element Colors"
      icon={
        <svg className="w-4 h-4 text-blue-600 dark:text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
        </svg>
      }
      iconBg="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-100 to-indigo-100 dark:from-blue-900/30 dark:to-indigo-900/30 flex items-center justify-center"
    >
      {fields.map(({ key, label }) => (
        <ColorSwatchPicker
          key={key}
          label={label}
          value={config.colors.text[key]}
          onChange={(color) => onChange("text", key, color)}
        />
      ))}
    </ColorCard>
  )
}

export function ColorSectionEditor({ config, onChange }: ColorSectionEditorProps) {
  return (
    <div className="space-y-4">
      <BackgroundColorsEditor config={config} onChange={onChange} />
      <LogoColorsEditor config={config} onChange={onChange} />
      <AccentColorsEditor config={config} onChange={onChange} />
      <TextColorsEditor config={config} onChange={onChange} />
    </div>
  )
}