"use client"

import { useState, useCallback, startTransition } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import dynamic from "next/dynamic"
import { CenterPanelEditor, LeftPanelEditor, RightPanelEditor } from "./editor/components/TextSectionEditor"
import { ColorSectionEditor } from "./editor/components/ColorSectionEditor"
import { NutritionTableEditor } from "./editor/components/NutritionTableEditor"
import { ExportPanel } from "./editor/components/ExportPanel"
import { DynamicEditor, SVGFileUploader } from "./editor/components/DynamicEditor"
import { DEFAULT_CONFIG } from "./editor/constants"
import { parseSVG, type ParsedSVG } from "./editor/utils/svgParser"
import type { SVGLiveConfig, NutritionRow } from "./editor/types"
import { Maximize2, Minimize2, Move, Upload, Layout } from "lucide-react"

const SVGLivePreview = dynamic(() => import("./editor/components/SVGLivePreview").then(m => ({ default: m.SVGLivePreview })), {
  ssr: false,
  loading: () => (
    <div className="w-full aspect-[650/450] animate-pulse bg-muted rounded-lg flex items-center justify-center">
      <span className="text-muted-foreground">Loading preview...</span>
    </div>
  ),
})

export default function Home() {
  const [config, setConfig] = useState<SVGLiveConfig>(DEFAULT_CONFIG)
  const [isPreviewFullscreen, setIsPreviewFullscreen] = useState(false)
  const [draggingEnabled, setDraggingEnabled] = useState(true)
  
  // Dynamic SVG mode
  const [editorMode, setEditorMode] = useState<"template" | "upload">("template")
  const [uploadedSVG, setUploadedSVG] = useState<ParsedSVG | null>(null)
  const [svgContent, setSvgContent] = useState<string>("")

  const handleTextChange = useCallback(
    (section: keyof SVGLiveConfig, field: string, value: string) => {
      startTransition(() => {
        setConfig((prev) => ({
          ...prev,
          [section]: {
            ...prev[section],
            [field]: value,
          },
        }))
      })
    },
    []
  )

  const handleNutritionChange = useCallback((field: string, value: string | NutritionRow[]) => {
    startTransition(() => {
      setConfig((prev) => ({
        ...prev,
        nutrition: {
          ...prev.nutrition,
          ...(typeof value === "string" ? { [field]: value } : { rows: value }),
        },
      }))
    })
  }, [])

  const handleColorChange = useCallback(
    (section: "background" | "logo" | "accent" | "text", field: string, value: string) => {
      startTransition(() => {
        setConfig((prev) => ({
          ...prev,
          colors: {
            ...prev.colors,
            [section]: {
              ...prev.colors[section],
              [field]: value,
            },
          },
        }))
      })
    },
    []
  )

  const handleSVGUpload = useCallback((file: File, content: string) => {
    try {
      const parsed = parseSVG(content)
      setUploadedSVG(parsed)
      setSvgContent(content)
      setEditorMode("upload")
    } catch (err) {
      console.error("Failed to parse SVG:", err)
      alert("Failed to parse SVG. Please check the file format.")
    }
  }, [])

  const handleSVGEdits = useCallback((_elementId: string, _attribute: string, _value: string) => {
    // Dynamic editor changes handled inline via onEdit prop
    void _elementId; void _attribute; void _value;
  }, [])

  const handleBackToTemplate = useCallback(() => {
    setEditorMode("template")
    setUploadedSVG(null)
    setSvgContent("")
  }, [])

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <header className="sticky top-0 z-50 border-b bg-white/80 dark:bg-zinc-900/80 backdrop-blur-md px-4 sm:px-6 py-3 sm:py-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 max-w-[1800px mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-500 to-amber-500 flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 2H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-zinc-900 dark:text-zinc-50">SVG Label Editor</h1>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 hidden sm:block">Janmitram Atta label customization</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg p-1">
              <Button
                variant={editorMode === "template" ? "default" : "ghost"}
                size="sm"
                onClick={() => editorMode !== "template" && handleBackToTemplate()}
                className={editorMode === "template" ? "bg-orange-500 hover:bg-orange-600" : ""}
              >
                <Layout className="w-3 h-3 mr-1" />
                Template
              </Button>
              <Button
                variant={editorMode === "upload" ? "default" : "ghost"}
                size="sm"
                onClick={() => {
                  if (uploadedSVG) {
                    setEditorMode("upload")
                  } else {
                    // Trigger file input click
                    const input = document.createElement("input")
                    input.type = "file"
                    input.accept = ".svg"
                    input.onchange = (e) => {
                      const file = (e.target as HTMLInputElement).files?.[0]
                      if (file) {
                        const reader = new FileReader()
                        reader.onload = (event) => {
                          const content = event.target?.result as string
                          if (content) {
                            try {
                              const parsed = parseSVG(content)
                              setUploadedSVG(parsed)
                              setSvgContent(content)
                              setEditorMode("upload")
                            } catch (err) {
                              console.error("Failed to parse SVG:", err)
                              alert("Failed to parse SVG. Please check the file format.")
                            }
                          }
                        }
                        reader.readAsText(file)
                      }
                    }
                    input.click()
                  }
                }}
                className={editorMode === "upload" || uploadedSVG ? "bg-orange-500 hover:bg-orange-600" : ""}
              >
                <Upload className="w-3 h-3 mr-1" />
                {uploadedSVG ? "Upload" : "Upload SVG"}
              </Button>
            </div>
            <ExportPanel config={config} />
          </div>
        </div>
      </header>

      <main className="p-4 sm:p-6 max-w-[1800px] mx-auto">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          <div className="xl:sticky xl:top-24 xl:self-start">
            <Card className="p-3 sm:p-4 bg-white dark:bg-zinc-900 shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-800">
              <div className="flex items-center justify-between mb-3 pb-3 border-b border-zinc-100 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold text-zinc-700 dark:text-zinc-300">Live Preview</h2>
                  <span className="text-xs text-green-600 dark:text-green-400 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"/>
                    Live
                  </span>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant={draggingEnabled ? "default" : "outline"}
                    size="sm"
                    onClick={() => setDraggingEnabled(!draggingEnabled)}
                    className={draggingEnabled ? "bg-orange-500 hover:bg-orange-600" : "border-zinc-300 dark:border-zinc-600"}
                    title={draggingEnabled ? "Dragging enabled" : "Dragging disabled"}
                  >
                    <Move className="w-3 h-3" />
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsPreviewFullscreen(!isPreviewFullscreen)}
                    className="border-zinc-300 dark:border-zinc-600"
                    title={isPreviewFullscreen ? "Restore" : "Maximize"}
                  >
                    {isPreviewFullscreen ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
                  </Button>
                </div>
              </div>
              <div className="bg-zinc-50 dark:bg-zinc-950 rounded-lg border overflow-hidden">
                {editorMode === "template" ? (
                  <SVGLivePreview 
                    config={config} 
                    draggingEnabled={draggingEnabled}
                    isFullscreen={isPreviewFullscreen}
                  />
                ) : uploadedSVG ? (
                  <div className="aspect-[650/450] flex items-center justify-center bg-white">
                    <iframe
                      srcDoc={svgContent}
                      className="w-full h-full"
                      title="SVG Preview"
                    />
                  </div>
                ) : (
                  <div className="aspect-[650/450] flex items-center justify-center">
                    <SVGFileUploader onUpload={handleSVGUpload} />
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Fullscreen Overlay */}
          {isPreviewFullscreen && (
            <div className="fixed inset-0 z-[100] bg-black/80 flex flex-col">
              <div className="flex items-center justify-between px-4 py-3 bg-white dark:bg-zinc-900 border-b">
                <h2 className="text-lg font-semibold">Live Preview</h2>
                <div className="flex items-center gap-2">
                  <Button
                    variant={draggingEnabled ? "default" : "outline"}
                    size="sm"
                    onClick={() => setDraggingEnabled(!draggingEnabled)}
                    className={draggingEnabled ? "bg-orange-500 hover:bg-orange-600" : "border-zinc-300"}
                    title={draggingEnabled ? "Dragging enabled" : "Dragging disabled"}
                  >
                    <Move className="w-4 h-4 mr-1" />
                    {draggingEnabled ? "Drag ON" : "Drag OFF"}
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => setIsPreviewFullscreen(false)}
                    className="bg-zinc-800 hover:bg-zinc-700"
                  >
                    <Minimize2 className="w-4 h-4 mr-1" />
                    Exit Fullscreen
                  </Button>
                </div>
              </div>
              <div className="flex-1 flex items-center justify-center p-4 overflow-auto">
                <div className="max-w-[900px] w-full bg-white rounded-lg shadow-2xl">
                  {editorMode === "template" ? (
                    <SVGLivePreview 
                      config={config} 
                      draggingEnabled={draggingEnabled}
                      isFullscreen={true}
                    />
                  ) : (
                    <div className="aspect-[650/450]">
                      <iframe
                        srcDoc={svgContent}
                        className="w-full h-full"
                        title="SVG Preview"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <div className="space-y-4">
            {editorMode === "upload" && uploadedSVG ? (
              <Card className="p-4 bg-white dark:bg-zinc-900">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold">Dynamic SVG Editor</h2>
                  <Button variant="outline" size="sm" onClick={handleBackToTemplate}>
                    <Layout className="w-4 h-4 mr-1" />
                    Back to Template
                  </Button>
                </div>
                <DynamicEditor
                  editables={uploadedSVG.editables}
                  draggables={uploadedSVG.draggables}
                  onEdit={handleSVGEdits}
                />
              </Card>
            ) : (
            <Tabs defaultValue="center" className="w-full">
              <TabsList className="grid w-full grid-cols-4 bg-zinc-100 dark:bg-zinc-800 p-1">
                <TabsTrigger value="center" className="text-xs sm:text-sm">Center</TabsTrigger>
                <TabsTrigger value="left" className="text-xs sm:text-sm">Left</TabsTrigger>
                <TabsTrigger value="right" className="text-xs sm:text-sm">Right</TabsTrigger>
                <TabsTrigger value="colors" className="text-xs sm:text-sm">Colors</TabsTrigger>
              </TabsList>

              <TabsContent value="center" className="mt-4 space-y-4">
                <CenterPanelEditor config={config} onChange={handleTextChange} />
              </TabsContent>

              <TabsContent value="left" className="mt-4 space-y-4">
                <LeftPanelEditor config={config} onChange={handleTextChange} />
                <NutritionTableEditor config={config} onChange={handleNutritionChange} />
              </TabsContent>

              <TabsContent value="right" className="mt-4 space-y-4">
                <RightPanelEditor config={config} onChange={handleTextChange} />
              </TabsContent>

              <TabsContent value="colors" className="mt-4 space-y-4">
                <ColorSectionEditor config={config} onChange={handleColorChange} />
              </TabsContent>
            </Tabs>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}