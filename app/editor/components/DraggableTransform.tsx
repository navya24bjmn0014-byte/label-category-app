"use client"

import { useState, useRef, useCallback, useMemo, useEffect } from "react"

interface DraggableTransformProps {
  children: React.ReactNode
  transform?: string
  disabled?: boolean
}

export function DraggableTransform({ children, transform, disabled = false }: DraggableTransformProps) {
  const [delta, setDelta] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const startPos = useRef({ x: 0, y: 0, dx: 0, dy: 0 })
  const isDraggingRef = useRef(false)

  const getScale = useCallback(() => {
    if (typeof window === "undefined") return { x: 1, y: 1 }
    const svg = document.querySelector("svg")
    if (!svg) return { x: 1, y: 1 }
    const vb = svg.viewBox?.baseVal
    const rect = svg.getBoundingClientRect()
    if (!vb || rect.width === 0) return { x: 1, y: 1 }
    return { x: vb.width / rect.width, y: vb.height / rect.height }
  }, [])

  const initialPos = useMemo(() => {
    if (!transform) return { x: 0, y: 0 }
    const match = transform.match(/translate\(([^)]+)\)/)
    if (match) {
      const parts = match[1].split(",").map(s => parseFloat(s.trim()))
      return { x: parts[0] || 0, y: parts[1] || 0 }
    }
    return { x: 0, y: 0 }
  }, [transform])

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    if (disabled) return
    e.preventDefault()
    e.stopPropagation()
    isDraggingRef.current = true
    startPos.current = { x: e.clientX, y: e.clientY, dx: delta.x, dy: delta.y }
    setIsDragging(true)
  }, [disabled, delta.x, delta.y])

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDraggingRef.current || disabled) return
    e.preventDefault()
    const scale = getScale()
    const newX = startPos.current.dx + (e.clientX - startPos.current.x) * scale.x
    const newY = startPos.current.dy + (e.clientY - startPos.current.y) * scale.y
    setDelta({ x: newX, y: newY })
  }, [disabled, getScale])

  const handleMouseUp = useCallback(() => {
    isDraggingRef.current = false
    setIsDragging(false)
  }, [])

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove)
      window.addEventListener("mouseup", handleMouseUp)
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      window.removeEventListener("mouseup", handleMouseUp)
    }
  }, [isDragging, handleMouseMove, handleMouseUp])

  const newTransform = useMemo(() => {
    const finalX = initialPos.x + delta.x
    const finalY = initialPos.y + delta.y
    if (transform?.includes("rotate")) {
      const rotateMatch = transform.match(/rotate\([^)]+\)/)
      const rotate = rotateMatch ? ` ${rotateMatch[0]}` : ""
      const scaleMatch = transform.match(/scale\([^)]+\)/)
      const scale = scaleMatch ? ` ${scaleMatch[0]}` : ""
      return `translate(${finalX}, ${finalY})${rotate}${scale}`
    }
    return `translate(${finalX}, ${finalY})`
  }, [transform, initialPos, delta])

  return (
    <g 
      transform={newTransform}
      onMouseDown={handleMouseDown}
      style={{ 
        cursor: disabled ? "default" : isDragging ? "grabbing" : "grab",
        opacity: isDragging ? 0.8 : 1,
      }}
    >
      {children}
    </g>
  )
}