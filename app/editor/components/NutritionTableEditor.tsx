"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { SVGLiveConfig, NutritionRow } from "../types"

interface NutritionTableEditorProps {
  config: SVGLiveConfig
  onChange: (field: string, value: string | NutritionRow[]) => void
}

export function NutritionTableEditor({ config, onChange }: NutritionTableEditorProps) {
  const [rows, setRows] = useState<NutritionRow[]>(config.nutrition.rows)

  const handleRowChange = (index: number, field: keyof NutritionRow, value: string) => {
    const updated = [...rows]
    updated[index] = { ...updated[index], [field]: value }
    setRows(updated)
    onChange("rows", updated)
  }

  const fields = [
    { key: "header", label: "Table Header" },
    { key: "headerNote", label: "Header Note" },
    { key: "per100gCol", label: "Per 100g Column" },
    { key: "dailyValueCol", label: "% Daily Value Column" },
    { key: "vitamins", label: "Vitamins Row" },
    { key: "vitamins2", label: "Vitamins Row 2" },
    { key: "vitamins3", label: "Vitamins Row 3" },
    { key: "disclaimer", label: "Footnote" },
    { key: "disclaimer2", label: "Footnote 2" },
  ]

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base">Nutrition Table</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          {fields.map(({ key, label }) => (
            <div key={key} className="space-y-1.5">
              <Label className="text-xs">{label}</Label>
              <Input
                className="h-8 text-sm"
                value={config.nutrition[key as keyof typeof config.nutrition] as string || ""}
                onChange={(e) => onChange(key, e.target.value)}
              />
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <Label className="text-xs font-medium">Nutrition Values</Label>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border">
              <thead>
                <tr className="bg-muted">
                  <th className="border p-2 text-left">Nutrient</th>
                  <th className="border p-2 text-center">Per 100g</th>
                  <th className="border p-2 text-center">% Daily Value</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((row, idx) => (
                  <tr key={idx}>
                    <td className="border p-1">
                      <Input
                        value={row.label}
                        onChange={(e) => handleRowChange(idx, "label", e.target.value)}
                        className="h-7"
                      />
                    </td>
                    <td className="border p-1">
                      <Input
                        value={row.per100g}
                        onChange={(e) => handleRowChange(idx, "per100g", e.target.value)}
                        className="h-7 text-center"
                      />
                    </td>
                    <td className="border p-1">
                      <Input
                        value={row.dailyValue}
                        onChange={(e) => handleRowChange(idx, "dailyValue", e.target.value)}
                        className="h-7 text-center"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}