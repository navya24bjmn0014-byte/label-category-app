"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Download, Image as ImageIcon } from "lucide-react"
import type { SVGLiveConfig } from "../types"

interface ExportPanelProps {
  config: SVGLiveConfig
}

export function ExportPanel({ config }: ExportPanelProps) {
  const [isExporting, setIsExporting] = useState(false)

  const generateSVGString = useCallback((): string => {
    const { centerPanel, leftPanel, nutrition, rightPanel, colors } = config
    
    return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 650 450" width="650" height="450">
  <defs>
    <style>
      .hindi { font-family: 'Mangal', 'Arial Unicode MS', 'Kohinoor Devanagari', sans-serif; }
      .english { font-family: 'Arial', 'Helvetica', sans-serif; }
      .script { font-family: 'Brush Script MT', 'Pacifico', cursive; }
      .bold { font-weight: bold; }
    </style>
    <linearGradient id="logoGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${colors.logo.logoGradientTop}"/>
      <stop offset="100%" stop-color="${colors.logo.logoGradientBottom}"/>
    </linearGradient>
    <linearGradient id="wheatGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${colors.accent.wheatGrain}" stop-opacity="0.7"/>
      <stop offset="100%" stop-color="${colors.accent.wheatGrain}"/>
    </linearGradient>
    <path id="curveText" d="M 260,195 Q 325,160 390,195" fill="none"/>
    <path id="isoTop" d="M 432,305 A 18,18 0 0,1 468,305" fill="none"/>
    <path id="isoBottom" d="M 468,305 A 18,18 0 0,1 432,305" fill="none"/>
    <g id="grain">
      <path d="M 0,0 Q 4,-6 0,-15 Q -4,-6 0,0" fill="${colors.accent.wheatGrain}" stroke="${colors.accent.wheatStroke}" stroke-width="0.5"/>
      <line x1="0" y1="-15" x2="0" y2="-25" stroke="${colors.accent.wheatStroke}" stroke-width="0.5"/>
    </g>
    <g id="wheatStalk">
      <path d="M 0,0 Q 10,40 20,100" fill="none" stroke="${colors.accent.wheatStalk}" stroke-width="1.5"/>
      <use href="#grain" x="0" y="0" transform="rotate(-15)"/>
      <use href="#grain" x="2" y="10" transform="rotate(10)"/>
      <use href="#grain" x="-2" y="20" transform="rotate(-20)"/>
      <use href="#grain" x="3" y="30" transform="rotate(15)"/>
      <use href="#grain" x="-3" y="40" transform="rotate(-15)"/>
      <use href="#grain" x="4" y="50" transform="rotate(20)"/>
      <use href="#grain" x="-2" y="60" transform="rotate(-10)"/>
      <use href="#grain" x="3" y="70" transform="rotate(10)"/>
    </g>
  </defs>

  <!-- BACKGROUND LAYER -->
  <rect x="0" y="0" width="15" height="450" fill="${colors.background.leftSeam}"/>
  <rect x="15" y="0" width="155" height="450" fill="${colors.background.leftPanel}"/>
  <rect x="15" y="40" width="155" height="10" fill="${colors.background.leftPanelTrim}"/>
  <rect x="170" y="0" width="310" height="450" fill="${colors.background.centerPanel}"/>
  <rect x="480" y="0" width="155" height="450" fill="${colors.background.rightPanel}"/>
  <rect x="480" y="40" width="155" height="10" fill="${colors.background.rightPanelTrim}"/>
  <rect x="635" y="0" width="15" height="450" fill="${colors.background.rightSeam}"/>
  <rect x="15" y="40" width="155" height="15" fill="${colors.background.sidePanelBarYellow}"/>
  <rect x="480" y="40" width="155" height="15" fill="${colors.background.sidePanelBarYellow}"/>

  <!-- CENTER PANEL (HERO) -->
  <polygon points="170,0 480,0 480,100 170,160" fill="${colors.background.centerPanel}" opacity="0.3"/>
  <polygon points="480,0 170,0 170,100 480,160" fill="${colors.background.centerPanel}" opacity="0.3"/>

  <g transform="translate(0, -10)">
    <polygon points="293,68 357,68 389,122 357,176 293,176 261,122" fill="${colors.text.mainText}" stroke="${colors.text.mainText}" stroke-width="2"/>
    <polygon points="296,72 354,72 384,122 354,172 296,172 266,122" fill="url(#logoGrad)"/>
    <path d="M 305,72 A 20,20 0 0,1 345,72 Z" fill="${colors.logo.logoSunrise}"/>
    <text x="325" y="93" font-size="14" class="hindi" text-anchor="middle" fill="${colors.logo.logoTextBlue}">${centerPanel.logoHindi}</text>
    <path d="M 290,140 Q 295,100 315,100 A 8,8 0 0,1 325,115 A 8,8 0 0,1 335,100 Q 355,100 360,140 Q 345,155 335,135 Q 325,160 315,135 Q 305,155 290,140 Z" fill="none" stroke="${colors.text.mainText}" stroke-width="2"/>
    <path d="M 295,140 Q 300,105 315,105 A 5,5 0 0,1 325,118 A 5,5 0 0,1 335,105 Q 350,105 355,140 Q 345,150 335,135 Q 325,155 315,135 Q 305,150 295,140 Z" fill="white"/>
    <circle cx="325" cy="125" r="4" fill="${colors.logo.logoDot}"/>
    <text x="325" y="160" font-size="11" class="english bold" text-anchor="middle" fill="${colors.logo.logoTextBlue}" letter-spacing="1.5">${centerPanel.logoEnglish}</text>
    <text x="375" y="65" font-size="12" class="english" fill="${colors.text.mainText}">®</text>
  </g>

  <text class="hindi bold" font-size="36" fill="${colors.text.mainText}">
    <textPath href="#curveText" start-offset="50%" text-anchor="middle">${centerPanel.titleHindi}</textPath>
  </text>
  <text x="325" y="215" class="script" font-size="46" text-anchor="middle" fill="${colors.text.mainText}">${centerPanel.titleEnglish}</text>
  <text x="325" y="245" class="hindi bold" font-size="28" text-anchor="middle" fill="${colors.text.mainText}">${centerPanel.titleHindiSub}</text>

  <g transform="translate(230, 220) rotate(-20)">
    <text x="0" y="0" class="english bold" font-size="16" fill="${colors.text.mainText}">${centerPanel.netWeightLabel}</text>
    <text x="10" y="22" class="english bold" font-size="22" fill="${colors.text.mainText}">${centerPanel.netWeightValue}</text>
  </g>

  <g transform="translate(0, 30)">
    <polygon points="325,185 455,295 325,410 195,295" fill="${colors.accent.diamondBg}" stroke="${colors.accent.diamondBorder}" stroke-width="8"/>
    <polygon points="325,200 440,295 325,395 210,295" fill="${colors.accent.diamondBg}"/>
    <g transform="translate(325, 360)">
      <use href="#wheatStalk" x="0" y="-120" transform="rotate(-30)"/>
      <use href="#wheatStalk" x="-20" y="-140" transform="rotate(10)"/>
      <use href="#wheatStalk" x="-5" y="-110" transform="rotate(40)"/>
      <use href="#wheatStalk" x="15" y="-100" transform="rotate(-10)"/>
      <use href="#wheatStalk" x="-35" y="-115" transform="rotate(25)"/>
      <path d="M 0,0 Q -40,-40 -60,-10 Q -30,-10 0,0" fill="${colors.accent.wheatGrain}"/>
      <path d="M 0,0 Q 40,-50 70,-20 Q 30,-20 0,0" fill="${colors.accent.wheatGrain}"/>
      <path d="M -10,-10 Q -50,-60 -30,-80 Q -10,-50 -10,-10" fill="${colors.accent.wheatGrain}"/>
    </g>
    <polygon points="325,410 440,360 325,395 210,360" fill="${colors.background.sidePanelBar}"/>
    <polygon points="325,410 210,360 210,380 325,430 440,380 440,360" fill="white"/>
  </g>

  <rect x="420" y="105" width="14" height="14" fill="${colors.accent.vegIcon}" stroke="${colors.accent.vegIconFill}" stroke-width="1.5"/>
  <circle cx="427" cy="112" r="4" fill="${colors.accent.vegIconFill}"/>

  <g transform="translate(415, 215)">
    <rect x="0" y="0" width="45" height="35" rx="5" fill="${colors.accent.naturalBadge}"/>
    <path d="M 25,-15 Q 40,-15 45,5 L 35,5 Q 30,-5 25,-15 Z" fill="${colors.accent.naturalBadge}"/>
    <text x="22.5" y="15" class="english bold" font-size="14" text-anchor="middle" fill="${colors.text.mainText}">100%</text>
    <text x="22.5" y="28" class="english" font-size="11" text-anchor="middle" fill="${colors.text.mainText}">Natural</text>
  </g>

  <g transform="translate(430, 300)">
    <circle cx="0" cy="0" r="24" fill="${colors.accent.isoCircle}"/>
    <circle cx="0" cy="0" r="22" fill="${colors.accent.isoInner}"/>
    <circle cx="0" cy="0" r="14" fill="${colors.text.mainText}"/>
    <path d="M -8,5 L 0,-8 L 8,5 Z" fill="${colors.accent.isoTriangle}"/>
    <text x="0" y="10" class="english bold" font-size="5" text-anchor="middle" fill="${colors.accent.isoTriangle}">ISO</text>
    <text x="0" y="-15" class="english bold" font-size="6" text-anchor="middle" fill="${colors.text.mainText}">CERTIFIED</text>
    <text x="0" y="19" class="english bold" font-size="5" text-anchor="middle" fill="${colors.text.mainText}">COMPANY</text>
    <text x="0" y="2" class="english" font-size="3" text-anchor="middle" fill="${colors.accent.isoTriangle}">9001:2015</text>
  </g>

  <g transform="translate(385, 360)">
    <rect x="0" y="0" width="70" height="30" rx="5" fill="${colors.accent.houseBadge}" stroke="${colors.accent.houseStroke}" stroke-width="2"/>
    <path d="M 35,2 L 60,14 L 55,14 L 55,20 L 15,20 L 15,14 L 10,14 Z" fill="none" stroke="${colors.accent.houseStroke}" stroke-width="1.5"/>
    <path d="M 35,4 L 58,15 L 12,15 Z" fill="${colors.accent.houseRoof}"/>
    <rect x="30" y="10" width="10" height="6" fill="${colors.accent.houseDoor}" stroke="${colors.accent.houseStroke}" stroke-width="0.5"/>
    <line x1="35" y1="10" x2="35" y2="16" stroke="${colors.accent.houseStroke}" stroke-width="0.5"/>
    <line x1="30" y1="13" x2="40" y2="13" stroke="${colors.accent.houseStroke}" stroke-width="0.5"/>
    <text x="35" y="24" class="hindi" font-size="6" text-anchor="middle" fill="${colors.text.mainText}">। गृहणी आगे आयें, ।</text>
    <text x="35" y="30" class="hindi" font-size="6" text-anchor="middle" fill="${colors.text.mainText}">घर से ही घर चलायें।</text>
  </g>

  <!-- LEFT PANEL (INFO) -->
  <g transform="translate(-160, 10) scale(0.6)">
    <polygon points="293,68 357,68 389,122 357,176 293,176 261,122" fill="${colors.text.mainText}" stroke="${colors.text.mainText}" stroke-width="2"/>
    <polygon points="296,72 354,72 384,122 354,172 296,172 266,122" fill="url(#logoGrad)"/>
    <path d="M 305,72 A 20,20 0 0,1 345,72 Z" fill="${colors.logo.logoSunrise}"/>
    <text x="325" y="93" font-size="16" class="hindi" text-anchor="middle" fill="${colors.logo.logoTextBlue}">${centerPanel.logoHindi}</text>
    <path d="M 290,140 Q 295,100 315,100 A 8,8 0 0,1 325,115 A 8,8 0 0,1 335,100 Q 355,100 360,140 Q 345,155 335,135 Q 325,160 315,135 Q 305,155 290,140 Z" fill="none" stroke="${colors.text.mainText}" stroke-width="2"/>
    <path d="M 295,140 Q 300,105 315,105 A 5,5 0 0,1 325,118 A 5,5 0 0,1 335,105 Q 350,105 355,140 Q 345,150 335,135 Q 325,155 315,135 Q 305,150 295,140 Z" fill="white"/>
    <circle cx="325" cy="125" r="4" fill="${colors.logo.logoDot}"/>
    <text x="325" y="160" font-size="12" class="english bold" text-anchor="middle" fill="${colors.logo.logoTextBlue}" letter-spacing="1">${centerPanel.logoEnglish}</text>
    <text x="395" y="65" font-size="16" class="english" fill="${colors.text.mainText}">®</text>
  </g>

  <text x="25" y="125" class="english bold" font-size="7" fill="${colors.text.mainText}">${leftPanel.netWeight}</text>
  <text x="75" y="125" class="english bold" font-size="7" fill="${colors.text.mainText}:</text>
  <text x="80" y="125" class="english" font-size="7" fill="${colors.text.accentText}">${leftPanel.netWeightValue}</text>

  <text x="25" y="135" class="english bold" font-size="7" fill="${colors.text.mainText}">${leftPanel.ingredients}</text>
  <text x="75" y="135" class="english bold" font-size="7" fill="${colors.text.mainText}:</text>
  <text x="80" y="135" class="english" font-size="7" fill="${colors.text.accentText}">${leftPanel.ingredientsValue}</text>

  <text x="25" y="145" class="english bold" font-size="7" fill="${colors.text.mainText}">${leftPanel.mrpLabel}</text>
  <text x="75" y="145" class="english bold" font-size="7" fill="${colors.text.mainText}:</text>
  <text x="25" y="152" class="english" font-size="4" fill="${colors.text.mainText}">${leftPanel.mrpNote}</text>

  <text x="25" y="162" class="english bold" font-size="7" fill="${colors.text.mainText}">${leftPanel.mrpUnit}</text>
  <text x="75" y="162" class="english bold" font-size="7" fill="${colors.text.mainText}:</text>
  <text x="25" y="169" class="english" font-size="4" fill="${colors.text.mainText}">${leftPanel.mrpUnitNote}</text>

  <text x="25" y="179" class="english bold" font-size="7" fill="${colors.text.mainText}">${leftPanel.batchNo}</text>
  <text x="75" y="179" class="english bold" font-size="7" fill="${colors.text.mainText}:</text>

  <text x="25" y="189" class="english bold" font-size="7" fill="${colors.text.mainText}">${leftPanel.packedOn}</text>
  <text x="75" y="189" class="english bold" font-size="7" fill="${colors.text.mainText}:</text>

  <text x="25" y="199" class="english bold" font-size="7" fill="${colors.text.mainText}">${leftPanel.useBy}</text>
  <text x="75" y="199" class="english bold" font-size="7" fill="${colors.text.mainText}:</text>

  <rect x="80" y="120" width="75" height="80" fill="white"/>

  <text x="92.5" y="210" class="english" font-size="7" text-anchor="middle" fill="${colors.text.mainText}">${leftPanel.manufacturerLabel}</text>
  <text x="92.5" y="222" class="english bold" font-size="10" text-anchor="middle" fill="${colors.text.mainText}">${leftPanel.companyName}</text>
  <text x="92.5" y="232" class="english" font-size="5" text-anchor="middle" fill="${colors.text.mainText}">${leftPanel.address}</text>

  <g transform="translate(75, 235)">
    <text x="17.5" y="12" class="english bold" font-size="12" text-anchor="middle" fill="${colors.text.mainText}">${leftPanel.fssaiLabel}</text>
    <path d="M 0,0 L 35,0 L 35,15 L 0,15 Z" fill="none"/>
    <path d="M 5,2 Q 10,2 12,6 Q 14,2 20,2" fill="none" stroke="${colors.text.fssaiStroke}" stroke-width="1.5"/>
  </g>
  <text x="92.5" y="252" class="english bold" font-size="7.5" text-anchor="middle" fill="${colors.text.mainText}">${leftPanel.fssaiLicNo}</text>

  <text x="92.5" y="260" class="english" font-size="4.5" text-anchor="middle" fill="${colors.text.mainText}">For any feedback &amp; complaint, please contact us at :</text>
  <text x="92.5" y="265" class="english" font-size="4.5" text-anchor="middle" fill="${colors.text.mainText}">Email us at : - ${leftPanel.feedbackEmail}</text>
  <text x="92.5" y="270" class="english" font-size="4.5" text-anchor="middle" fill="${colors.text.mainText}">Visite us at :- ${leftPanel.feedbackWebsite}</text>
  <text x="92.5" y="275" class="english" font-size="4.5" text-anchor="middle" fill="${colors.text.mainText}">Call us at Customer Care No. : ${leftPanel.feedbackPhone}</text>
  <text x="92.5" y="280" class="english" font-size="4.5" text-anchor="middle" fill="${colors.text.mainText}">Write us at : ${leftPanel.feedbackWrite}</text>
  <text x="92.5" y="285" class="english" font-size="4.5" text-anchor="middle" fill="${colors.text.mainText}">${leftPanel.feedbackAddress1}</text>

  <!-- NUTRITION TABLE -->
  <g transform="translate(25, 290)">
    <rect x="0" y="0" width="135" height="70" fill="none" stroke="${colors.text.mainText}" stroke-width="0.5"/>
    <rect x="0" y="0" width="135" height="10" fill="${colors.background.sidePanelBar}" stroke="${colors.text.mainText}" stroke-width="0.5"/>
    <text x="67.5" y="7" class="english bold" font-size="6" text-anchor="middle" fill="${colors.text.mainText}">${nutrition.header}</text>
    <text x="133" y="14" class="english" font-size="3.5" text-anchor="end" fill="${colors.text.mainText}">${nutrition.headerNote}</text>
    <line x1="0" y1="16" x2="135" y2="16" stroke="${colors.text.mainText}" stroke-width="0.5"/>
    <line x1="75" y1="10" x2="75" y2="70" stroke="${colors.text.mainText}" stroke-width="0.5"/>
    <line x1="105" y1="10" x2="105" y2="70" stroke="${colors.text.mainText}" stroke-width="0.5"/>
    <text x="88" y="14" class="english bold" font-size="3.5" text-anchor="middle" fill="${colors.text.mainText}">${nutrition.per100gCol}</text>
    <text x="120" y="14" class="english bold" font-size="3.5" text-anchor="middle" fill="${colors.text.mainText}">${nutrition.dailyValueCol}</text>
${nutrition.rows.map((row, idx) => `
    <line x1="0" y1="${22 + idx * 6}" x2="135" y2="${22 + idx * 6}" stroke="${colors.text.mainText}" stroke-width="0.2"/>
    <text x="2" y="${20 + idx * 6}" class="english" font-size="4.5" fill="${colors.text.mainText}">${row.label}</text>
    <text x="90" y="${20 + idx * 6}" text-anchor="middle" class="english" font-size="4.5" fill="${colors.text.mainText}">${row.per100g}</text>
    <text x="120" y="${20 + idx * 6}" text-anchor="middle" class="english" font-size="4.5" fill="${colors.text.mainText}">${row.dailyValue}</text>
`).join('')}
    <text x="0" y="74" class="english" font-size="3" fill="${colors.text.mainText}">
      <tspan x="0" dy="0">${nutrition.vitamins}</tspan>
      <tspan x="0" dy="4">${nutrition.vitamins2}</tspan>
      <tspan x="0" dy="4">${nutrition.vitamins3}</tspan>
    </text>
    <text x="0" y="86" class="english" font-size="3" fill="${colors.text.mainText}">${nutrition.disclaimer}</text>
    <text x="0" y="89" class="english" font-size="3" fill="${colors.text.mainText}">${nutrition.disclaimer2}</text>
  </g>

  <g transform="translate(80, 385)">
    <circle cx="12.5" cy="12.5" r="10" fill="none" stroke="${colors.accent.vegIconFill}" stroke-width="1.5"/>
    <path d="M 5,15 Q 12,5 20,15" fill="none" stroke="${colors.accent.naturalBadge}" stroke-width="2"/>
    <text x="12.5" y="32" class="english bold" font-size="5" text-anchor="middle" fill="${colors.text.mainText}">NIAM</text>
  </g>

  <text x="92.5" y="425" class="english" font-size="5.5" text-anchor="middle" fill="${colors.text.mainText}">${leftPanel.footerNIAM}</text>
  <text x="92.5" y="432" class="english" font-size="5.5" text-anchor="middle" fill="${colors.text.mainText}">${leftPanel.footerNIAM2}</text>

  <g transform="translate(15, 442)">
    <text x="0" y="0" class="english" font-size="4" fill="${colors.text.mainText}">${leftPanel.disclaimer}</text>
    <text x="0" y="4" class="english" font-size="4" fill="${colors.text.mainText}">${leftPanel.disclaimerNote}</text>
    <text x="0" y="8" class="english" font-size="4" fill="${colors.text.mainText}">${leftPanel.disclaimerNote2}</text>
    <text x="0" y="12" class="english" font-size="4" fill="${colors.text.mainText}">${leftPanel.bottomText1}</text>
    <text x="0" y="16" class="english bold" font-size="4" fill="${colors.text.mainText}" xml:space="preserve">${leftPanel.storageInstructions}: <tspan font-weight="normal">${leftPanel.storageNote}</tspan></text>
    <text x="0" y="30" class="hindi bold" font-size="6.5" fill="${colors.text.mainText}">${leftPanel.bottomTextHindi}</text>
  </g>

  <!-- RIGHT PANEL (PRODUCTS) -->
  <g transform="translate(480, 0)">
    <rect x="25" y="60" width="105" height="15" rx="2" fill="${colors.text.headerBox}"/>
    <text x="77.5" y="71" class="hindi bold" font-size="10" text-anchor="middle" fill="white">${rightPanel.headerCategory}</text>

    <rect x="42.5" y="85" width="70" height="12" rx="3" fill="${colors.text.productCat}"/>
    <text x="77.5" y="94" class="hindi bold" font-size="8" text-anchor="middle" fill="${colors.text.productCatText}">${rightPanel.cat1Label}</text>

    <rect x="52.5" y="102" width="50" height="12" rx="3" fill="${colors.text.productCat}"/>
    <text x="77.5" y="111" class="hindi bold" font-size="8" text-anchor="middle" fill="${colors.text.productCatText}">${rightPanel.cat2Label}</text>

    <text x="77.5" y="123" class="hindi bold" font-size="7.5" text-anchor="middle" fill="${colors.text.mainText}">${rightPanel.cat3Items[0]}</text>
    <text x="77.5" y="133" class="hindi bold" font-size="7.5" text-anchor="middle" fill="${colors.text.mainText}">${rightPanel.cat3Items[1]}</text>

    <rect x="57.5" y="140" width="40" height="12" rx="3" fill="${colors.text.productCat}"/>
    <text x="77.5" y="149" class="hindi bold" font-size="8" text-anchor="middle" fill="${colors.text.productCatText}">${rightPanel.cat3Label}</text>
    <text x="77.5" y="161" class="hindi bold" font-size="7.5" text-anchor="middle" fill="${colors.text.mainText}">${rightPanel.cat3Items[0]}</text>

    <rect x="57.5" y="168" width="40" height="12" rx="3" fill="${colors.text.productCat}"/>
    <text x="77.5" y="177" class="hindi bold" font-size="8" text-anchor="middle" fill="${colors.text.productCatText}">${rightPanel.cat4Label}</text>
    <text x="77.5" y="189" class="hindi bold" font-size="7.5" text-anchor="middle" fill="${colors.text.mainText}">${rightPanel.cat4Items[0]}</text>

    <rect x="42.5" y="196" width="70" height="12" rx="3" fill="${colors.text.productCat}"/>
    <text x="77.5" y="205" class="hindi bold" font-size="8" text-anchor="middle" fill="${colors.text.productCatText}">${rightPanel.cat5Label}</text>

    <rect x="47.5" y="213" width="60" height="12" rx="3" fill="${colors.text.productCat}"/>
    <text x="77.5" y="222" class="hindi bold" font-size="8" text-anchor="middle" fill="${colors.text.productCatText}">${rightPanel.cat6Label}</text>
    <text x="77.5" y="234" class="hindi bold" font-size="7.5" text-anchor="middle" fill="${colors.text.mainText}">${rightPanel.cat6Items[0]}</text>
    <text x="77.5" y="244" class="hindi bold" font-size="7.5" text-anchor="middle" fill="${colors.text.mainText}">${rightPanel.cat6Items[1]}</text>

    <rect x="57.5" y="251" width="40" height="12" rx="3" fill="${colors.text.productCat}"/>
    <text x="77.5" y="260" class="hindi bold" font-size="8" text-anchor="middle" fill="${colors.text.productCatText}">${rightPanel.cat7Label}</text>
    <text x="77.5" y="272" class="hindi bold" font-size="9" text-anchor="middle" fill="${colors.text.mainText}">${rightPanel.cat7Items2[0]}</text>
    <text x="77.5" y="282" class="hindi bold" font-size="9" text-anchor="middle" fill="${colors.text.mainText}">${rightPanel.cat7Items2[1]}</text>
    <text x="77.5" y="292" class="hindi bold" font-size="9" text-anchor="middle" fill="${colors.text.mainText}">${rightPanel.cat7Items2[2]}</text>
    <text x="77.5" y="302" class="hindi bold" font-size="9" text-anchor="middle" fill="${colors.text.mainText}">${rightPanel.cat7Items2[3]}</text>

    <rect x="47.5" y="309" width="60" height="12" rx="3" fill="${colors.text.productCat}"/>
    <text x="77.5" y="318" class="hindi bold" font-size="8" text-anchor="middle" fill="${colors.text.productCatText}">${rightPanel.cat8Label}</text>
    <text x="77.5" y="330" class="hindi bold" font-size="7.5" text-anchor="middle" fill="${colors.text.mainText}">${rightPanel.cat8Items[0]}</text>

    <g transform="translate(30, 345)">
      <polygon points="5,0 90,0 95,15 90,30 5,30 0,15" fill="${colors.text.calloutBg}"/>
      <text x="47.5" y="12" class="hindi" font-size="9" text-anchor="middle" fill="white">${rightPanel.footerCallout}</text>
      <text x="47.5" y="25" class="hindi bold" font-size="14" text-anchor="middle" fill="white">${rightPanel.footerCalloutName}</text>
    </g>

    <g transform="translate(35, 380)">
      <g transform="translate(5, 0) scale(0.6)">
        <path d="M 10,0 L 20,0 L 15,8 Z" fill="none" stroke="${colors.text.mainText}" stroke-width="1.5"/>
        <path d="M 2,15 L 8,5 L 14,10 Z" fill="none" stroke="${colors.text.mainText}" stroke-width="1.5"/>
        <path d="M 18,15 L 24,10 L 30,15 Z" fill="none" stroke="${colors.text.mainText}" stroke-width="1.5"/>
        <text x="15" y="25" class="english" font-size="6" text-anchor="middle" fill="${colors.text.mainText}">OTHER</text>
      </g>

      <g transform="translate(35, 3) scale(0.5)">
        <circle cx="5" cy="5" r="5" fill="none" stroke="${colors.text.mainText}" stroke-width="1"/>
        <circle cx="20" cy="5" r="5" fill="none" stroke="${colors.text.mainText}" stroke-width="1"/>
        <path d="M 10,5 Q 12.5,2 15,5" fill="none" stroke="${colors.text.mainText}" stroke-width="1"/>
        <line x1="-2" y1="5" x2="0" y2="5" stroke="${colors.text.mainText}" stroke-width="1"/>
        <line x1="25" y1="5" x2="27" y2="5" stroke="${colors.text.mainText}" stroke-width="1"/>
        <text x="5" y="6" class="hindi" font-size="3" text-anchor="middle" fill="${colors.text.mainText}">स्वच्छ</text>
        <text x="20" y="6" class="hindi" font-size="3" text-anchor="middle" fill="${colors.text.mainText}">भारत</text>
        <text x="12.5" y="14" class="hindi" font-size="3" text-anchor="middle" fill="${colors.text.mainText}">एक कदम स्वच्छता की ओर</text>
      </g>

      <g transform="translate(65, -2) scale(0.5)">
        <circle cx="10" cy="10" r="10" fill="none" stroke="${colors.text.mainText}" stroke-width="0.5"/>
        <rect x="6" y="5" width="8" height="10" fill="none" stroke="${colors.text.mainText}" stroke-width="1"/>
        <path d="M 4,5 L 16,5 M 10,5 L 10,2 M 8,2 L 12,2" stroke="${colors.text.mainText}" stroke-width="1" fill="none"/>
        <text x="10" y="25" class="english" font-size="4" text-anchor="middle" fill="${colors.text.mainText}">CLEAN &amp; GREEN</text>
      </g>
    </g>
  </g>
</svg>`
  }, [config])

  const handleExportSVG = useCallback(() => {
    const svgString = generateSVGString()
    const blob = new Blob([svgString], { type: "image/svg+xml" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = "janmitram-label.svg"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }, [generateSVGString])

  const handleExportPNG = useCallback(async () => {
    setIsExporting(true)
    try {
      const svgString = generateSVGString()
      const svgBlob = new Blob([svgString], { type: "image/svg+xml" })
      const url = URL.createObjectURL(svgBlob)
      
      const img = new Image()
      const canvas = document.createElement("canvas")
      canvas.width = 650 * 2
      canvas.height = 450 * 2
      
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve()
        img.onerror = reject
        img.src = url
      })
      
      const ctx = canvas.getContext("2d")
      if (!ctx) throw new Error("Could not get canvas context")
      
      ctx.scale(2, 2)
      ctx.drawImage(img, 0, 0)
      
      canvas.toBlob((blob) => {
        if (!blob) return
        const link = document.createElement("a")
        link.href = URL.createObjectURL(blob)
        link.download = "janmitram-label.png"
        link.click()
      }, "image/png")
      
      URL.revokeObjectURL(url)
    } catch (err) {
      console.error("PNG export failed:", err)
    } finally {
      setIsExporting(false)
    }
  }, [generateSVGString])

  return (
    <div className="flex gap-2">
      <Button 
        onClick={handleExportSVG} 
        disabled={isExporting}
        variant="outline"
        className="border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800"
      >
        <Download className="w-4 h-4 mr-1.5" />
        <span className="hidden sm:inline">SVG</span>
      </Button>
      <Button 
        onClick={handleExportPNG} 
        disabled={isExporting}
        className="bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white border-0"
      >
        {isExporting ? (
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Exporting...
          </span>
        ) : (
          <>
            <ImageIcon className="w-4 h-4 mr-1.5" />
            <span className="hidden sm:inline">PNG</span>
          </>
        )}
      </Button>
    </div>
  )
}