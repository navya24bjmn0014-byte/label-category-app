"use client"

import { useState, useRef, useCallback, useMemo, useEffect } from "react"

interface SVGDraggableProps {
  children: React.ReactNode
  baseX: number
  baseY: number
  onDragEnd?: (deltaX: number, deltaY: number) => void
  disabled?: boolean
}

export function SVGDraggable({
  children,
  baseX = 0,
  baseY = 0,
  disabled = false,
  onDragEnd,
}: SVGDraggableProps) {
  const [delta, setDelta] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const groupRef = useRef<SVGGElement>(null)
  
  const startPos = useRef<{x: number, y: number, dx: number, dy: number}>({x: 0, y: 0, dx: 0, dy: 0})

  const getScale = useCallback(() => {
    const svg = typeof document !== "undefined" ? document.querySelector("svg") : null
    if (!svg) return { x: 1, y: 1 }
    const vb = svg.viewBox?.baseVal
    const rect = svg.getBoundingClientRect()
    if (!vb || rect.width === 0) return { x: 1, y: 1 }
    return { x: vb.width / rect.width, y: vb.height / rect.height }
  }, [])

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    if (disabled) return
    e.preventDefault()
    e.stopPropagation()
    startPos.current = {
      x: e.clientX,
      y: e.clientY,
      dx: delta.x,
      dy: delta.y,
    }
    setIsDragging(true)
  }, [disabled, delta.x, delta.y])

  useEffect(() => {
    if (!isDragging) return
    
    const onMove = (e: MouseEvent) => {
      const scale = getScale()
      setDelta({
        x: startPos.current.dx + (e.clientX - startPos.current.x) * scale.x,
        y: startPos.current.dy + (e.clientY - startPos.current.y) * scale.y,
      })
    }
    
    const onUp = () => {
      if (onDragEnd) onDragEnd(delta.x, delta.y)
      setIsDragging(false)
    }
    
    window.addEventListener("mousemove", onMove)
    window.addEventListener("mouseup", onUp)
    return () => {
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseup", onUp)
    }
  }, [isDragging, delta.x, delta.y, onDragEnd])

  const transform = useMemo(
    () => `translate(${baseX + delta.x}, ${baseY + delta.y})`,
    [baseX, baseY, delta.x, delta.y]
  )

  return (
    <g 
      ref={groupRef} 
      transform={transform} 
      onMouseDown={onMouseDown}
      style={{ 
        cursor: disabled ? "default" : isDragging ? "grabbing" : "grab",
      }}
    >
      {children}
      <title>{isDragging ? "Dragging..." : "Click and drag to move"}</title>
    </g>
  )
}