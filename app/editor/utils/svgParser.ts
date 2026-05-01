export interface SVGElementData {
  id: string
  tag: string
  attributes: Record<string, string>
  children: SVGElementData[]
  textContent?: string
  parentId?: string
}

export interface EditableElement {
  id: string
  path: string
  attribute: string
  currentValue: string
  displayName: string
  type: "text" | "color" | "number" | "select"
  options?: string[]
}

export interface DraggableElement {
  id: string
  path: string
  tag: string
  x: number
  y: number
  transform?: string
}

export interface ParsedSVG {
  elements: SVGElementData[]
  editables: EditableElement[]
  draggables: DraggableElement[]
  viewBox: { width: number; height: number }
  defs: SVGElementData[]
}

export function parseSVG(svgString: string): ParsedSVG {
  const parser = new DOMParser()
  const doc = parser.parseFromString(svgString, "image/svg+xml")
  const svg = doc.querySelector("svg")
  
  if (!svg) {
    throw new Error("Invalid SVG: No root <svg> element found")
  }

  const viewBox = svg.viewBox?.baseVal
    ? { width: svg.viewBox.baseVal.width, height: svg.viewBox.baseVal.height }
    : { width: 650, height: 450 }

  const elements: SVGElementData[] = []
  const editables: EditableElement[] = []
  const draggables: DraggableElement[] = []
  const defs: SVGElementData[] = []

  function getElementPath(element: Element): string {
    const parts: string[] = []
    let current: Element | null = element
    while (current && current !== svg) {
      const tag = current.tagName.toLowerCase()
      const id = current.id || tag + "-" + Math.random().toString(36).substr(2, 9)
      parts.unshift(`[id="${id}"]`)
      current = current.parentElement
    }
    return parts.join(" > ")
  }

  function extractAttributes(element: Element): Record<string, string> {
    const attrs: Record<string, string> = {}
    for (const attr of Array.from(element.attributes)) {
      attrs[attr.name] = attr.value
    }
    return attrs
  }

  function isEditable(element: Element): boolean {
    const tag = element.tagName.toLowerCase()
    const hasDataEditable = element.getAttribute("data-editable") === "true"
    const hasDataField = element.hasAttribute("data-field")
    if (hasDataEditable || hasDataField) return true
    
    if (tag === "text" || tag === "tspan") {
      return true
    }
    
    const fill = element.getAttribute("fill")
    const stroke = element.getAttribute("stroke")
    if (fill && fill.startsWith("#") || stroke?.startsWith("#")) {
      return true
    }
    
    return false
  }

  function isColorAttribute(value: string): boolean {
    return value.startsWith("#") || 
           value.startsWith("rgb") || 
           value.startsWith("hsl") ||
           value === "white" ||
           value === "black" ||
           value === "none" ||
           value === "transparent"
  }

  function generateDisplayName(element: Element, attribute: string): string {
    const tag = element.tagName.toLowerCase()
    const id = element.id
    if (id) return `${tag}#${id}.${attribute}`
    
    const parent = element.parentElement
    const parentTag = parent?.tagName.toLowerCase() || "svg"
    return `${parentTag} > ${tag}.${attribute}`
  }

  function extractPosition(element: Element): { x: number; y: number; transform?: string } {
    const x = parseFloat(element.getAttribute("x") || "0")
    const y = parseFloat(element.getAttribute("y") || "0")
    const transform = element.getAttribute("transform") || undefined
    
    let finalX = x
    let finalY = y
    const finalTransform = transform
    
    if (transform?.includes("translate")) {
      const match = transform.match(/translate\(([^)]+)\)/)
      if (match) {
        const [tx, ty] = match[1].split(",").map(s => parseFloat(s.trim()))
        finalX = tx || x
        finalY = ty || y
      }
    }
    
    return { x: finalX, y: finalY, transform: finalTransform }
  }

  function isDraggable(element: Element): boolean {
    const tag = element.tagName.toLowerCase()
    const hasDataDraggable = element.getAttribute("data-draggable") === "true"
    if (hasDataDraggable) return true
    
    if (["g", "path", "rect", "circle", "ellipse", "polygon", "text"].includes(tag)) {
      const hasPosition = element.hasAttribute("x") || 
                       element.hasAttribute("y") || 
                       element.hasAttribute("transform")
      return hasPosition
    }
    
    return false
  }

  function processElement(element: Element, parentId?: string): void {
    const tag = element.tagName.toLowerCase()
    const id = element.id || tag + "-" + Math.random().toString(36).substr(2, 9)
    if (!element.id) element.id = id
    
    const attributes = extractAttributes(element)
    const textContent = element.textContent?.trim() || undefined
    
    const elementData: SVGElementData = {
      id,
      tag,
      attributes,
      children: [],
      textContent,
      parentId,
    }
    
    if (tag === "defs") {
      defs.push(elementData)
    } else {
      elements.push(elementData)
    }
    
    if (isEditable(element)) {
      if ((tag === "text" || tag === "tspan") && textContent) {
        editables.push({
          id,
          path: getElementPath(element),
          attribute: "textContent",
          currentValue: textContent,
          displayName: generateDisplayName(element, "content"),
          type: "text",
        })
      }
      
      if (attributes.fill && isColorAttribute(attributes.fill)) {
        editables.push({
          id,
          path: getElementPath(element),
          attribute: "fill",
          currentValue: attributes.fill,
          displayName: generateDisplayName(element, "fill"),
          type: "color",
        })
      }
      
      if (attributes.stroke && isColorAttribute(attributes.stroke)) {
        editables.push({
          id,
          path: getElementPath(element),
          attribute: "stroke",
          currentValue: attributes.stroke,
          displayName: generateDisplayName(element, "stroke"),
          type: "color",
        })
      }
      
      if (attributes.opacity) {
        editables.push({
          id,
          path: getElementPath(element),
          attribute: "opacity",
          currentValue: attributes.opacity,
          displayName: generateDisplayName(element, "opacity"),
          type: "number",
        })
      }
    }
    
    if (isDraggable(element)) {
      const pos = extractPosition(element)
      draggables.push({
        id,
        path: getElementPath(element),
        tag,
        x: pos.x,
        y: pos.y,
        transform: pos.transform,
      })
    }
    
    for (const child of Array.from(element.children)) {
      if (child instanceof Element) {
        processElement(child, id)
      }
    }
  }

  if (svg) {
    for (const child of Array.from(svg.children)) {
      if (child instanceof Element) {
        processElement(child)
      }
    }
  }

  return {
    elements,
    editables,
    draggables,
    viewBox,
    defs,
  }
}

export function serializeSVG(parsed: ParsedSVG, edits: Record<string, Record<string, string>>): string {
  const elementMap = new Map<string, Element>()
  
  const parser = new DOMParser()
  const doc = parser.parseFromString("<svg></svg>", "image/svg+xml")
  const svg = doc.documentElement
  
  svg.setAttribute("xmlns", "http://www.w3.org/2000/svg")
  svg.setAttribute("viewBox", `0 0 ${parsed.viewBox.width} ${parsed.viewBox.height}`)
  
  function createElement(data: SVGElementData): Element {
    const el = doc.createElement(data.tag)
    
    for (const [attr, value] of Object.entries(data.attributes)) {
      if (attr === "id" && value) {
        el.setAttribute("id", value)
      } else if (attr !== "children") {
        el.setAttribute(attr, value)
      }
    }
    
    if (data.textContent) {
      el.textContent = data.textContent
    }
    
    elementMap.set(data.id, el)
    return el
  }
  
  for (const def of parsed.defs) {
    const defEl = createElement(def)
    svg.appendChild(defEl)
  }
  
  for (const el of parsed.elements) {
    const elObj = createElement(el)
    svg.appendChild(elObj)
  }
  
  for (const editable of parsed.editables) {
    const target = elementMap.get(editable.id)
    const changes = edits[editable.id]
    if (target && changes) {
      for (const [attr, value] of Object.entries(changes)) {
        if (attr === "textContent") {
          target.textContent = value
        } else {
          target.setAttribute(attr, value)
        }
      }
    }
  }
  
  return new XMLSerializer().serializeToString(doc)
}

export function flattenSVG(svgString: string): string {
  const parser = new DOMParser()
  const doc = parser.parseFromString(svgString, "image/svg+xml")
  const svg = doc.querySelector("svg")
  
  if (!svg) return svgString
  
  function removeIds(element: Element): void {
    const tag = element.tagName.toLowerCase()
    if (tag === "defs" || tag === "style" || tag === "script") return
    
    if (!element.hasAttribute("data-keep-id")) {
    }
    
    for (const child of Array.from(element.children)) {
      removeIds(child)
    }
  }
  
  removeIds(svg)
  
  return new XMLSerializer().serializeToString(doc)
}

export function generateUniqueId(): string {
  return "el-" + Math.random().toString(36).substr(2, 9)
}