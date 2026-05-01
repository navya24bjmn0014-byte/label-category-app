"use client"

import { useState, useCallback, memo } from "react"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { COLOR_PALETTE } from "../constants"

interface ColorSwatchPickerProps {
  value: string
  onChange: (color: string) => void
  label?: string
  className?: string
}

const MemoizedSwatch = memo(function MemoizedSwatch({
  color,
  isSelected,
  onClick,
}: {
  color: string
  isSelected: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "w-7 h-7 sm:w-6 sm:h-6 rounded-lg border-2 transition-all hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-1",
        isSelected
          ? "border-zinc-900 dark:border-zinc-100 ring-2 ring-orange-500/50 scale-105"
          : "border-zinc-200 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500"
      )}
      style={{ backgroundColor: color }}
      title={color}
      aria-label={`Select color ${color}`}
    />
  )
})

MemoizedSwatch.displayName = "MemoizedSwatch"

export function ColorSwatchPicker({ value, onChange, label, className }: ColorSwatchPickerProps) {
  const [customColor, setCustomColor] = useState(value.toUpperCase())
  const [isOpen, setIsOpen] = useState(false)

  const handleCustomChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const color = e.target.value.toUpperCase()
    setCustomColor(color)
    if (/^#[0-9A-Fa-f]{6}$/.test(color)) {
      onChange(color)
    }
  }, [onChange])

  const handleCustomBlur = useCallback(() => {
    if (/^#[0-9A-Fa-f]{6}$/.test(customColor)) {
      onChange(customColor)
    } else {
      setCustomColor(value.toUpperCase())
    }
    setIsOpen(false)
  }, [customColor, onChange, value])

  const handleNativeColorChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const color = e.target.value.toUpperCase()
    onChange(color)
    setCustomColor(color)
    setIsOpen(false)
  }, [onChange])

  const normalizedValue = value.toUpperCase()
  const normalizedCustom = customColor.toUpperCase()

  return (
    <div className={cn("space-y-2", className)}>
      {label && (
        <div className="flex items-center justify-between">
          <label className="text-xs sm:text-sm font-medium text-zinc-700 dark:text-zinc-300">{label}</label>
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{normalizedValue}</span>
        </div>
      )}
      <div className="flex items-start gap-2">
        <div className="flex flex-wrap gap-1.5 sm:gap-1">
          {COLOR_PALETTE.map((color) => (
            <MemoizedSwatch
              key={color}
              color={color}
              isSelected={normalizedValue === color.toUpperCase()}
              onClick={() => {
                onChange(color.toUpperCase())
                setCustomColor(color.toUpperCase())
              }}
            />
          ))}
        </div>
        <div className="flex items-center gap-1.5 ml-1 sm:ml-2">
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className={cn(
                "w-9 h-9 sm:w-8 sm:h-8 rounded-lg border-2 transition-all",
                "hover:border-zinc-400 dark:hover:border-zinc-500",
                isOpen ? "border-orange-500 ring-2 ring-orange-500/30" : "border-zinc-200 dark:border-zinc-700"
              )}
              style={{ backgroundColor: normalizedValue }}
              title="Click for custom color picker"
              aria-label="Open color picker"
            />
            {isOpen && (
              <div className="absolute top-full left-0 mt-2 p-2 bg-white dark:bg-zinc-800 rounded-lg shadow-lg border border-zinc-200 dark:border-zinc-700 z-10">
                <input
                  type="color"
                  value={normalizedValue}
                  onChange={handleNativeColorChange}
                  className="w-24 h-24 cursor-pointer rounded"
                />
              </div>
            )}
          </div>
          <Input
            type="text"
            value={normalizedCustom}
            onChange={handleCustomChange}
            onBlur={handleCustomBlur}
            onKeyDown={(e) => e.key === "Enter" && handleCustomBlur()}
            placeholder="#000000"
            className="w-24 sm:w-20 h-9 sm:h-8 text-xs font-mono uppercase"
            maxLength={7}
            aria-label="Hex color input"
          />
        </div>
      </div>
    </div>
  )
}