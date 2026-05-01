"use client"

import { useMemo } from "react"

interface SimpleSVGPreviewProps {
  svgContent: string
}

export function SimpleSVGPreview({ svgContent }: SimpleSVGPreviewProps) {
  const modifiedContent = useMemo(() => {
    if (!svgContent) return ""
    
    try {
      const parser = new DOMParser()
      const doc = parser.parseFromString(svgContent, "image/svg+xml")
      const svg = doc.querySelector("svg")
      
      if (!svg) return svgContent
      
      // Ensure viewBox is set
      if (!svg.hasAttribute("viewBox")) {
        const w = svg.getAttribute("width") || "650"
        const h = svg.getAttribute("height") || "450"
        svg.setAttribute("viewBox", `0 0 ${w} ${h}`)
      }
      
      // Ensure xmlns is present
      if (!svg.hasAttribute("xmlns")) {
        svg.setAttribute("xmlns", "http://www.w3.org/2000/svg")
      }
      
      return new XMLSerializer().serializeToString(svg)
    } catch {
      return svgContent
    }
  }, [svgContent])

  if (!svgContent) {
    return (
      <div className="flex items-center justify-center h-full text-zinc-400">
        No SVG loaded
      </div>
    )
  }

  return (
    <div className="w-full h-full overflow-auto bg-white">
      <iframe
        srcDoc={modifiedContent}
        className="w-full h-full border-0"
        title="SVG Preview"
        sandbox="allow-same-origin"
      />
    </div>
  )
}