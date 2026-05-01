"use client"

import { useCallback, useMemo } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { AlertCircle, Palette, Move, Type } from "lucide-react"
import type { EditableElement, DraggableElement } from "../utils/svgParser"

interface DynamicEditorProps {
  editables: EditableElement[]
  draggables: DraggableElement[]
  onEdit: (elementId: string, attribute: string, value: string) => void
}

export function DynamicEditor({ editables, draggables, onEdit }: DynamicEditorProps) {
  const textElements = useMemo(
    () => editables.filter((e) => e.type === "text"),
    [editables]
  )

  const colorElements = useMemo(
    () => editables.filter((e) => e.type === "color"),
    [editables]
  )

  const handleEdit = useCallback(
    (elementId: string, attribute: string, value: string) => {
      onEdit(elementId, attribute, value)
    },
    [onEdit]
  )

  if (editables.length === 0 && draggables.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-center">
        <AlertCircle className="w-12 h-12 text-orange-500 mb-4" />
        <h3 className="text-lg font-semibold mb-2">No Editable Elements</h3>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          This SVG doesn&apos;t have elements marked as editable.
          <br />
          Add <code className="text-xs bg-zinc-100 dark:bg-zinc-800 px-1 rounded">data-editable</code>{" "}
          attribute to elements you want to edit.
        </p>
      </div>
    )
  }

  return (
    <Tabs defaultValue="text" className="w-full">
      <TabsList className="grid w-full grid-cols-3 bg-zinc-100 dark:bg-zinc-800 p-1">
        <TabsTrigger value="text" className="text-xs flex items-center gap-1">
          <Type className="w-3 h-3" />
          Text ({textElements.length})
        </TabsTrigger>
        <TabsTrigger value="colors" className="text-xs flex items-center gap-1">
          <Palette className="w-3 h-3" />
          Colors ({colorElements.length})
        </TabsTrigger>
        <TabsTrigger value="position" className="text-xs flex items-center gap-1">
          <Move className="w-3 h-3" />
          Move ({draggables.length})
        </TabsTrigger>
      </TabsList>

      <TabsContent value="text" className="mt-4 space-y-3">
        {textElements.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center py-4">
            No text elements found
          </p>
        ) : (
          textElements.map((el) => (
            <div key={el.id + el.attribute} className="space-y-1.5">
              <Label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                {el.displayName}
              </Label>
              <Input
                value={el.currentValue}
                onChange={(e) => handleEdit(el.id, el.attribute, e.target.value)}
                className="h-9 text-sm"
              />
            </div>
          ))
        )}
      </TabsContent>

      <TabsContent value="colors" className="mt-4 space-y-3">
        {colorElements.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center py-4">
            No color elements found
          </p>
        ) : (
          colorElements.map((el) => (
            <div key={el.id + el.attribute} className="space-y-1.5">
              <Label className="text-xs font-medium text-zinc-600 dark:text-zinc-400">
                {el.displayName}
              </Label>
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={el.currentValue.startsWith("#") ? el.currentValue : "#000000"}
                  onChange={(e) => handleEdit(el.id, el.attribute, e.target.value)}
                  className="w-10 h-10 rounded border border-zinc-300 dark:border-zinc-600 cursor-pointer"
                />
                <Input
                  value={el.currentValue}
                  onChange={(e) => handleEdit(el.id, el.attribute, e.target.value)}
                  className="flex-1 h-9 text-sm"
                  placeholder="Hex color"
                />
              </div>
            </div>
          ))
        )}
      </TabsContent>

      <TabsContent value="position" className="mt-4 space-y-3">
        {draggables.length === 0 ? (
          <p className="text-sm text-zinc-500 dark:text-zinc-400 text-center py-4">
            No draggable elements found
          </p>
        ) : (
          <div className="space-y-2">
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Click and drag elements when Move toggle is enabled.
            </p>
            <div className="grid grid-cols-2 gap-2">
              {draggables.map((el) => (
                <div
                  key={el.id}
                  className="p-2 bg-zinc-50 dark:bg-zinc-800 rounded text-xs"
                >
                  <div className="font-medium truncate">{el.tag}</div>
                  <div className="text-zinc-500">
                    x: {el.x}, y: {el.y}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </TabsContent>
    </Tabs>
  )
}

interface FileUploadProps {
  onUpload: (file: File, content: string) => void
}

export function SVGFileUploader({ onUpload }: FileUploadProps) {
  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (!file) return

      if (!file.name.toLowerCase().endsWith(".svg")) {
        alert("Please upload an SVG file")
        return
      }

      const reader = new FileReader()
      reader.onload = (event) => {
        const content = event.target?.result as string
        if (content) {
          onUpload(file, content)
        }
      }
      reader.readAsText(file)
    },
    [onUpload]
  )

  return (
    <label className="flex-1 cursor-pointer">
      <div className="flex items-center justify-center w-full h-32 border-2 border-dashed border-zinc-300 dark:border-zinc-600 rounded-lg hover:border-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors">
        <div className="text-center">
          <Type className="w-8 h-8 mx-auto mb-2 text-zinc-400" />
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            Drop SVG file or click to browse
          </p>
          <p className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
            Supports data-editable attributes
          </p>
        </div>
      </div>
      <input
        type="file"
        accept=".svg"
        onChange={handleFileChange}
        className="hidden"
      />
    </label>
  )
}