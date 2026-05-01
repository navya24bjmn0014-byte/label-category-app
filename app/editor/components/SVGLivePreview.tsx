"use client"

import type { SVGLiveConfig } from "../types"
import { SVGDraggable } from "./SVGDraggable"
import { DraggableTransform } from "./DraggableTransform"

interface SVGLivePreviewProps {
  config: SVGLiveConfig
  draggingEnabled?: boolean
  isFullscreen?: boolean
}

export function SVGLivePreview({ config, draggingEnabled = true, isFullscreen = false }: SVGLivePreviewProps) {
  const { centerPanel, leftPanel, nutrition, rightPanel, colors } = config

  const svgScale = isFullscreen ? "w-full h-full" : "max-w-[650px]"

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 650 450"
      width="100%"
      height="100%"
      className={svgScale}
    >
      <defs>
        <style>
          {`.hindi { font-family: 'Mangal', 'Arial Unicode MS', 'Kohinoor Devanagari', sans-serif; }
          .english { font-family: 'Arial', 'Helvetica', sans-serif; }
          .script { font-family: 'Brush Script MT', 'Pacifico', cursive; }
          .bold { font-weight: bold; }`}
        </style>

        <linearGradient id="logoGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={colors.logo.logoGradientTop} />
          <stop offset="100%" stopColor={colors.logo.logoGradientBottom} />
        </linearGradient>

        <linearGradient id="wheatGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={colors.accent.wheatGrain} stopOpacity="0.7" />
          <stop offset="100%" stopColor={colors.accent.wheatGrain} />
        </linearGradient>

        <path id="curveText" d="M 260,195 Q 325,160 390,195" fill="none" />

        <path id="isoTop" d="M 432,305 A 18,18 0 0,1 468,305" fill="none" />
        <path id="isoBottom" d="M 468,305 A 18,18 0 0,1 432,305" fill="none" />

        <g id="grain">
          <path d="M 0,0 Q 4,-6 0,-15 Q -4,-6 0,0" fill={colors.accent.wheatGrain} stroke={colors.accent.wheatStroke} strokeWidth="0.5" />
          <line x1="0" y1="-15" x2="0" y2="-25" stroke={colors.accent.wheatStroke} strokeWidth="0.5" />
        </g>

        <g id="wheatStalk">
          <path d="M 0,0 Q 10,40 20,100" fill="none" stroke={colors.accent.wheatStalk} strokeWidth="1.5" />
          <use href="#grain" x="0" y="0" transform="rotate(-15)" />
          <use href="#grain" x="2" y="10" transform="rotate(10)" />
          <use href="#grain" x="-2" y="20" transform="rotate(-20)" />
          <use href="#grain" x="3" y="30" transform="rotate(15)" />
          <use href="#grain" x="-3" y="40" transform="rotate(-15)" />
          <use href="#grain" x="4" y="50" transform="rotate(20)" />
          <use href="#grain" x="-2" y="60" transform="rotate(-10)" />
          <use href="#grain" x="3" y="70" transform="rotate(10)" />
        </g>
      </defs>

      {/* BACKGROUND LAYER */}
      <rect x="0" y="0" width="15" height="450" fill={colors.background.leftSeam} />
      <rect x="15" y="0" width="155" height="450" fill={colors.background.leftPanel} />
      <rect x="15" y="40" width="155" height="10" fill={colors.background.leftPanelTrim} />
      <rect x="170" y="0" width="310" height="450" fill={colors.background.centerPanel} />
      <rect x="480" y="0" width="155" height="450" fill={colors.background.rightPanel} />
      <rect x="480" y="40" width="155" height="10" fill={colors.background.rightPanelTrim} />
      <rect x="635" y="0" width="15" height="450" fill={colors.background.rightSeam} />

      <rect x="15" y="40" width="155" height="15" fill={colors.background.sidePanelBarYellow} />
      <rect x="480" y="40" width="155" height="15" fill={colors.background.sidePanelBarYellow} />

       {/* CENTER PANEL (HERO) */}
       <polygon points="170,0 480,0 480,100 170,160" fill={colors.background.centerPanel} opacity="0.3" />
       <polygon points="480,0 170,0 170,100 480,160" fill={colors.background.centerPanel} opacity="0.3" />

       {/* Logo Group - Main Branding */}
       <DraggableTransform transform="translate(0, -10)" disabled={!draggingEnabled}>
         <polygon points="293,68 357,68 389,122 357,176 293,176 261,122" fill={colors.text.mainText} stroke={colors.text.mainText} strokeWidth="2" />
         <polygon points="296,72 354,72 384,122 354,172 296,172 266,122" fill="url(#logoGrad)" />
         <path d="M 305,72 A 20,20 0 0,1 345,72 Z" fill={colors.logo.logoSunrise} />
         <text x="325" y="93" fontSize="14" className="hindi" textAnchor="middle" fill={colors.logo.logoTextBlue}>{centerPanel.logoHindi}</text>
         <path d="M 290,140 Q 295,100 315,100 A 8,8 0 0,1 325,115 A 8,8 0 0,1 335,100 Q 355,100 360,140 Q 345,155 335,135 Q 325,160 315,135 Q 305,155 290,140 Z" fill="none" stroke={colors.text.mainText} strokeWidth="2" />
         <path d="M 295,140 Q 300,105 315,105 A 5,5 0 0,1 325,118 A 5,5 0 0,1 335,105 Q 350,105 355,140 Q 345,150 335,135 Q 325,155 315,135 Q 305,150 295,140 Z" fill="white" />
         <circle cx="325" cy="125" r="4" fill={colors.logo.logoDot} />
         <text x="325" y="160" fontSize="11" className="english bold" textAnchor="middle" fill={colors.logo.logoTextBlue} letterSpacing="1.5">{centerPanel.logoEnglish}</text>
         <text x="375" y="65" fontSize="12" className="english" fill={colors.text.mainText}>®</text>
       </DraggableTransform>

       {/* Title Elements */}
       <DraggableTransform transform="translate(0, 110)" disabled={!draggingEnabled}>
         <text className="hindi bold" fontSize="36" fill={colors.text.mainText}>
           <textPath href="#curveText" startOffset="50%" textAnchor="middle">{centerPanel.titleHindi}</textPath>
         </text>
         <text x="325" y="215" className="script" fontSize="46" textAnchor="middle" fill={colors.text.mainText}>{centerPanel.titleEnglish}</text>
         <text x="325" y="245" className="hindi bold" fontSize="28" textAnchor="middle" fill={colors.text.mainText}>{centerPanel.titleHindiSub}</text>
       </DraggableTransform>

       {/* Net Weight Section */}
       <DraggableTransform transform="translate(230, 220) rotate(-20)" disabled={!draggingEnabled}>
         <text x="0" y="0" className="english bold" fontSize="16" fill={colors.text.mainText}>{centerPanel.netWeightLabel}</text>
         <text x="10" y="22" className="english bold" fontSize="22" fill={colors.text.mainText}>{centerPanel.netWeightValue}</text>
       </DraggableTransform>

       {/* Diamond/Wheat Background Group */}
       <DraggableTransform transform="translate(0, 30)" disabled={!draggingEnabled}>
         <polygon points="325,185 455,295 325,410 195,295" fill={colors.accent.diamondBg} stroke={colors.accent.diamondBorder} strokeWidth="8" />
         <polygon points="325,200 440,295 325,395 210,295" fill={colors.accent.diamondBg} />
         <g transform="translate(325, 360)">
           <use href="#wheatStalk" x="0" y="-120" transform="rotate(-30)" />
           <use href="#wheatStalk" x="-20" y="-140" transform="rotate(10)" />
           <use href="#wheatStalk" x="-5" y="-110" transform="rotate(40)" />
           <use href="#wheatStalk" x="15" y="-100" transform="rotate(-10)" />
           <use href="#wheatStalk" x="-35" y="-115" transform="rotate(25)" />
           <path d="M 0,0 Q -40,-40 -60,-10 Q -30,-10 0,0" fill={colors.accent.wheatGrain} />
           <path d="M 0,0 Q 40,-50 70,-20 Q 30,-20 0,0" fill={colors.accent.wheatGrain} />
           <path d="M -10,-10 Q -50,-60 -30,-80 Q -10,-50 -10,-10" fill={colors.accent.wheatGrain} />
         </g>
         <polygon points="325,410 440,360 325,395 210,360" fill={colors.background.sidePanelBar} />
         <polygon points="325,410 210,360 210,380 325,430 440,380 440,360" fill="white" />
       </DraggableTransform>

      <text className="hindi bold" fontSize="36" fill={colors.text.mainText}>
        <textPath href="#curveText" startOffset="50%" textAnchor="middle">{centerPanel.titleHindi}</textPath>
      </text>
      <text x="325" y="215" className="script" fontSize="46" textAnchor="middle" fill={colors.text.mainText}>{centerPanel.titleEnglish}</text>
      <text x="325" y="245" className="hindi bold" fontSize="28" textAnchor="middle" fill={colors.text.mainText}>{centerPanel.titleHindiSub}</text>

      <DraggableTransform transform="translate(230, 220) rotate(-20)" disabled={!draggingEnabled}>
        <text x="0" y="0" className="english bold" fontSize="16" fill={colors.text.mainText}>{centerPanel.netWeightLabel}</text>
        <text x="10" y="22" className="english bold" fontSize="22" fill={colors.text.mainText}>{centerPanel.netWeightValue}</text>
      </DraggableTransform>

      <DraggableTransform transform="translate(0, 30)" disabled={!draggingEnabled}>
        <polygon points="325,185 455,295 325,410 195,295" fill={colors.accent.diamondBg} stroke={colors.accent.diamondBorder} strokeWidth="8" />
        <polygon points="325,200 440,295 325,395 210,295" fill={colors.accent.diamondBg} />
        <g transform="translate(325, 360)">
          <use href="#wheatStalk" x="0" y="-120" transform="rotate(-30)" />
          <use href="#wheatStalk" x="-20" y="-140" transform="rotate(10)" />
          <use href="#wheatStalk" x="-5" y="-110" transform="rotate(40)" />
          <use href="#wheatStalk" x="15" y="-100" transform="rotate(-10)" />
          <use href="#wheatStalk" x="-35" y="-115" transform="rotate(25)" />
          <path d="M 0,0 Q -40,-40 -60,-10 Q -30,-10 0,0" fill={colors.accent.wheatGrain} />
          <path d="M 0,0 Q 40,-50 70,-20 Q 30,-20 0,0" fill={colors.accent.wheatGrain} />
          <path d="M -10,-10 Q -50,-60 -30,-80 Q -10,-50 -10,-10" fill={colors.accent.wheatGrain} />
        </g>
        <polygon points="325,410 440,360 325,395 210,360" fill={colors.background.sidePanelBar} />
        <polygon points="325,410 210,360 210,380 325,430 440,380 440,360" fill="white" />
      </DraggableTransform>

      <rect x="420" y="105" width="14" height="14" fill={colors.accent.vegIcon} stroke={colors.accent.vegIconFill} strokeWidth="1.5" />
      <circle cx="427" cy="112" r="4" fill={colors.accent.vegIconFill} />

      <SVGDraggable
        baseX={415}
        baseY={215}
        disabled={!draggingEnabled}
      >
        <g>
          <rect x="0" y="0" width="45" height="35" rx="5" fill={colors.accent.naturalBadge} />
          <path d="M 25,-15 Q 40,-15 45,5 L 35,5 Q 30,-5 25,-15 Z" fill={colors.accent.naturalBadge} />
          <text x="22.5" y="15" className="english bold" fontSize="14" textAnchor="middle" fill={colors.text.mainText}>100%</text>
          <text x="22.5" y="28" className="english" fontSize="11" textAnchor="middle" fill={colors.text.mainText}>Natural</text>
        </g>
      </SVGDraggable>

      <SVGDraggable
        baseX={430}
        baseY={300}
        disabled={!draggingEnabled}
      >
        <g>
          <circle cx="0" cy="0" r="24" fill={colors.accent.isoCircle} />
          <circle cx="0" cy="0" r="22" fill={colors.accent.isoInner} />
          <circle cx="0" cy="0" r="14" fill={colors.text.mainText} />
          <path d="M -8,5 L 0,-8 L 8,5 Z" fill={colors.accent.isoTriangle} />
          <text x="0" y="10" className="english bold" fontSize="5" textAnchor="middle" fill={colors.accent.isoTriangle}>ISO</text>
          <text x="0" y="-15" className="english bold" fontSize="6" textAnchor="middle" fill={colors.text.mainText}>CERTIFIED</text>
          <text x="0" y="19" className="english bold" fontSize="5" textAnchor="middle" fill={colors.text.mainText}>COMPANY</text>
          <text x="0" y="2" className="english" fontSize="3" textAnchor="middle" fill={colors.accent.isoTriangle}>9001:2015</text>
        </g>
      </SVGDraggable>

      <SVGDraggable
        baseX={385}
        baseY={360}
        disabled={!draggingEnabled}
      >
        <g>
          <rect x="0" y="0" width="70" height="30" rx="5" fill={colors.accent.houseBadge} stroke={colors.accent.houseStroke} strokeWidth="2" />
          <path d="M 35,2 L 60,14 L 55,14 L 55,20 L 15,20 L 15,14 L 10,14 Z" fill="none" stroke={colors.accent.houseStroke} strokeWidth="1.5" />
          <path d="M 35,4 L 58,15 L 12,15 Z" fill={colors.accent.houseRoof} />
          <rect x="30" y="10" width="10" height="6" fill={colors.accent.houseDoor} stroke={colors.accent.houseStroke} strokeWidth="0.5" />
          <line x1="35" y1="10" x2="35" y2="16" stroke={colors.accent.houseStroke} strokeWidth="0.5" />
          <line x1="30" y1="13" x2="40" y2="13" stroke={colors.accent.houseStroke} strokeWidth="0.5" />
          <text x="35" y="24" className="hindi" fontSize="6" textAnchor="middle" fill={colors.text.mainText}>। गृहणी आगे आयें, ।</text>
          <text x="35" y="30" className="hindi" fontSize="6" textAnchor="middle" fill={colors.text.mainText}>घर से ही घर चलायें।</text>
        </g>
      </SVGDraggable>

       {/* LEFT PANEL (INFO) */}
       {/* Left Panel Logo */}
       <DraggableTransform transform="translate(-160, 10) scale(0.6)" disabled={!draggingEnabled}>
         <polygon points="293,68 357,68 389,122 357,176 293,176 261,122" fill={colors.text.mainText} stroke={colors.text.mainText} strokeWidth="2" />
         <polygon points="296,72 354,72 384,122 354,172 296,172 266,122" fill="url(#logoGrad)" />
         <path d="M 305,72 A 20,20 0 0,1 345,72 Z" fill={colors.logo.logoSunrise} />
         <text x="325" y="93" fontSize="16" className="hindi" textAnchor="middle" fill={colors.logo.logoTextBlue}>{centerPanel.logoHindi}</text>
         <path d="M 290,140 Q 295,100 315,100 A 8,8 0 0,1 325,115 A 8,8 0 0,1 335,100 Q 355,100 360,140 Q 345,155 335,135 Q 325,160 315,135 Q 305,155 290,140 Z" fill="none" stroke={colors.text.mainText} strokeWidth="2" />
         <path d="M 295,140 Q 300,105 315,105 A 5,5 0 0,1 325,118 A 5,5 0 0,1 335,105 Q 350,105 355,140 Q 345,150 335,135 Q 325,155 315,135 Q 305,150 295,140 Z" fill="white" />
         <circle cx="325" cy="125" r="4" fill={colors.logo.logoDot} />
         <text x="325" y="160" fontSize="12" className="english bold" textAnchor="middle" fill={colors.logo.logoTextBlue} letterSpacing="1">{centerPanel.logoEnglish}</text>
         <text x="395" y="65" fontSize="16" className="english" fill={colors.text.mainText}>®</text>
       </DraggableTransform>

       {/* Left Panel Text Sections */}
       <DraggableTransform transform="translate(0, 100)" disabled={!draggingEnabled}>
         <text x="25" y="125" className="english bold" fontSize="7" fill={colors.text.mainText}>{leftPanel.netWeight}</text>
         <text x="75" y="125" className="english bold" fontSize="7" fill={colors.text.mainText}>:</text>
         <text x="80" y="125" className="english" fontSize="7" fill={colors.text.accentText}>{leftPanel.netWeightValue}</text>
         
         <text x="25" y="135" className="english bold" fontSize="7" fill={colors.text.mainText}>{leftPanel.ingredients}</text>
         <text x="75" y="135" className="english bold" fontSize="7" fill={colors.text.mainText}>:</text>
         <text x="80" y="135" className="english" fontSize="7" fill={colors.text.accentText}>{leftPanel.ingredientsValue}</text>
         
         <text x="25" y="145" className="english bold" fontSize="7" fill={colors.text.mainText}>{leftPanel.mrpLabel}</text>
         <text x="75" y="145" className="english bold" fontSize="7" fill={colors.text.mainText}>:</text>
         <text x="25" y="152" className="english" fontSize="4" fill={colors.text.mainText}>{leftPanel.mrpNote}</text>
         
         <text x="25" y="162" className="english bold" fontSize="7" fill={colors.text.mainText}>{leftPanel.mrpUnit}</text>
         <text x="75" y="162" className="english bold" fontSize="7" fill={colors.text.mainText}>:</text>
         <text x="25" y="169" className="english" fontSize="4" fill={colors.text.mainText}>{leftPanel.mrpUnitNote}</text>
         
         <text x="25" y="179" className="english bold" fontSize="7" fill={colors.text.mainText}>{leftPanel.batchNo}</text>
         <text x="75" y="179" className="english bold" fontSize="7" fill={colors.text.mainText}>:</text>
         
         <text x="25" y="189" className="english bold" fontSize="7" fill={colors.text.mainText}>{leftPanel.packedOn}</text>
         <text x="75" y="189" className="english bold" fontSize="7" fill={colors.text.mainText}>:</text>
         
         <text x="25" y="199" className="english bold" fontSize="7" fill={colors.text.mainText}>{leftPanel.useBy}</text>
         <text x="75" y="199" className="english bold" fontSize="7" fill={colors.text.mainText}>:</text>
         
         <rect x="80" y="120" width="75" height="80" fill="white" />
       </DraggableTransform>

       {/* Manufacturer Info */}
       <DraggableTransform transform="translate(0, 210)" disabled={!draggingEnabled}>
         <text x="92.5" y="210" className="english" fontSize="7" textAnchor="middle" fill={colors.text.mainText}>{leftPanel.manufacturerLabel}</text>
         <text x="92.5" y="222" className="english bold" fontSize="10" textAnchor="middle" fill={colors.text.mainText}>{leftPanel.companyName}</text>
         <text x="92.5" y="232" className="english" fontSize="5" textAnchor="middle" fill={colors.text.mainText}>{leftPanel.address}</text>
       </DraggableTransform>

       {/* FSSAI Section */}
       <DraggableTransform transform="translate(0, 240)" disabled={!draggingEnabled}>
         <g transform="translate(75, 235)">
           <text x="17.5" y="12" className="english bold" fontSize="12" textAnchor="middle" fill={colors.text.mainText}>{leftPanel.fssaiLabel}</text>
           <path d="M 0,0 L 35,0 L 35,15 L 0,15 Z" fill="none" />
           <path d="M 5,2 Q 10,2 12,6 Q 14,2 20,2" fill="none" stroke={colors.text.fssaiStroke} strokeWidth="1.5" />
         </g>
         <text x="92.5" y="252" className="english bold" fontSize="7.5" textAnchor="middle" fill={colors.text.mainText}>{leftPanel.fssaiLicNo}</text>
       </DraggableTransform>

       {/* Feedback Section */}
       <DraggableTransform transform="translate(0, 260)" disabled={!draggingEnabled}>
         <text x="92.5" y="260" className="english" fontSize="4.5" textAnchor="middle" fill={colors.text.mainText}>For any feedback &amp; complaint, please contact us at :</text>
         <text x="92.5" y="265" className="english" fontSize="4.5" textAnchor="middle" fill={colors.text.mainText}>Email us at : - {leftPanel.feedbackEmail}</text>
         <text x="92.5" y="270" className="english" fontSize="4.5" textAnchor="middle" fill={colors.text.mainText}>Visite us at :- {leftPanel.feedbackWebsite}</text>
         <text x="92.5" y="275" className="english" fontSize="4.5" textAnchor="middle" fill={colors.text.mainText}>Call us at Customer Care No. : {leftPanel.feedbackPhone}</text>
         <text x="92.5" y="280" className="english" fontSize="4.5" textAnchor="middle" fill={colors.text.mainText}>Write us at : {leftPanel.feedbackWrite}</text>
         <text x="92.5" y="285" className="english" fontSize="4.5" textAnchor="middle" fill={colors.text.mainText}>{leftPanel.feedbackAddress1}</text>
       </DraggableTransform>

{/* NUTRITION TABLE */}
      <DraggableTransform transform="translate(25, 290)" disabled={!draggingEnabled}>
        <rect x="0" y="0" width="135" height="70" fill="none" stroke={colors.text.mainText} strokeWidth="0.5" />
        <rect x="0" y="0" width="135" height="10" fill={colors.background.sidePanelBar} stroke={colors.text.mainText} strokeWidth="0.5" />
        <text x="67.5" y="7" className="english bold" fontSize="6" textAnchor="middle" fill={colors.text.mainText}>{nutrition.header}</text>
        <text x="133" y="14" className="english" fontSize="3.5" textAnchor="end" fill={colors.text.mainText}>{nutrition.headerNote}</text>
        <line x1="0" y1="16" x2="135" y2="16" stroke={colors.text.mainText} strokeWidth="0.5" />
        <line x1="75" y1="10" x2="75" y2="70" stroke={colors.text.mainText} strokeWidth="0.5" />
        <line x1="105" y1="10" x2="105" y2="70" stroke={colors.text.mainText} strokeWidth="0.5" />
        <text x="88" y="14" className="english bold" fontSize="3.5" textAnchor="middle" fill={colors.text.mainText}>{nutrition.per100gCol}</text>
        <text x="120" y="14" className="english bold" fontSize="3.5" textAnchor="middle" fill={colors.text.mainText}>{nutrition.dailyValueCol}</text>

        {nutrition.rows.map((row, idx) => (
          <g key={idx}>
            <line x1="0" y1={22 + idx * 6} x2="135" y2={22 + idx * 6} stroke={colors.text.mainText} strokeWidth="0.2" />
            <text x="2" y={20 + idx * 6} className="english" fontSize="4.5" fill={colors.text.mainText}>{row.label}</text>
            <text x="90" y={20 + idx * 6} textAnchor="middle" className="english" fontSize="4.5" fill={colors.text.mainText}>{row.per100g}</text>
            <text x="120" y={20 + idx * 6} textAnchor="middle" className="english" fontSize="4.5" fill={colors.text.mainText}>{row.dailyValue}</text>
          </g>
        ))}

        <text x="0" y="74" className="english" fontSize="3" fill={colors.text.mainText}>
          <tspan x="0" dy="0">{nutrition.vitamins}</tspan>
          <tspan x="0" dy="4">{nutrition.vitamins2}</tspan>
          <tspan x="0" dy="4">{nutrition.vitamins3}</tspan>
        </text>
<text x="0" y="86" className="english" fontSize="3" fill={colors.text.mainText}>{nutrition.disclaimer}</text>
        <text x="0" y="89" className="english" fontSize="3" fill={colors.text.mainText}>{nutrition.disclaimer2}</text>
      </DraggableTransform>

      {/* NIAM Badge */}
       <DraggableTransform transform="translate(80, 385)" disabled={!draggingEnabled}>
         <g>
           <circle cx="12.5" cy="12.5" r="10" fill="none" stroke={colors.accent.vegIconFill} strokeWidth="1.5" />
           <path d="M 5,15 Q 12,5 20,15" fill="none" stroke={colors.accent.naturalBadge} strokeWidth="2" />
           <text x="12.5" y="32" className="english bold" fontSize="5" textAnchor="middle" fill={colors.text.mainText}>NIAM</text>
         </g>
       </DraggableTransform>

       {/* Left Panel Footer */}
       <DraggableTransform transform="translate(0, 415)" disabled={!draggingEnabled}>
         <text x="92.5" y="425" className="english" fontSize="5.5" textAnchor="middle" fill={colors.text.mainText}>{leftPanel.footerNIAM}</text>
         <text x="92.5" y="432" className="english" fontSize="5.5" textAnchor="middle" fill={colors.text.mainText}>{leftPanel.footerNIAM2}</text>
       </DraggableTransform>

       {/* Disclaimer and Storage Info */}
       <DraggableTransform transform="translate(15, 442)" disabled={!draggingEnabled}>
         <text x="0" y="0" className="english" fontSize="4" fill={colors.text.mainText}>{leftPanel.disclaimer}</text>
         <text x="0" y="4" className="english" fontSize="4" fill={colors.text.mainText}>{leftPanel.disclaimerNote}</text>
         <text x="0" y="8" className="english" fontSize="4" fill={colors.text.mainText}>{leftPanel.disclaimerNote2}</text>
         <text x="0" y="12" className="english" fontSize="4" fill={colors.text.mainText}>{leftPanel.bottomText1}</text>
         <text x="0" y="16" className="english bold" fontSize="4" fill={colors.text.mainText}>
           {leftPanel.storageInstructions}: <tspan fontWeight="normal">{leftPanel.storageNote}</tspan>
         </text>
         <text x="0" y="30" className="hindi bold" fontSize="6.5" fill={colors.text.mainText}>{leftPanel.bottomTextHindi}</text>
       </DraggableTransform>

      {/* RIGHT PANEL (PRODUCTS) */}
      <DraggableTransform transform="translate(480, 0)" disabled={!draggingEnabled}>
        <rect x="25" y="60" width="105" height="15" rx="2" fill={colors.text.headerBox} />
        <text x="77.5" y="71" className="hindi bold" fontSize="10" textAnchor="middle" fill="white">{rightPanel.headerCategory}</text>

        <rect x="42.5" y="85" width="70" height="12" rx="3" fill={colors.text.productCat} />
        <text x="77.5" y="94" className="hindi bold" fontSize="8" textAnchor="middle" fill={colors.text.productCatText}>{rightPanel.cat1Label}</text>

        <rect x="52.5" y="102" width="50" height="12" rx="3" fill={colors.text.productCat} />
        <text x="77.5" y="111" className="hindi bold" fontSize="8" textAnchor="middle" fill={colors.text.productCatText}>{rightPanel.cat2Label}</text>

        <text x="77.5" y="123" className="hindi bold" fontSize="7.5" textAnchor="middle" fill={colors.text.mainText}>{rightPanel.cat3Items[0]}</text>
        <text x="77.5" y="133" className="hindi bold" fontSize="7.5" textAnchor="middle" fill={colors.text.mainText}>{rightPanel.cat3Items[1]}</text>

        <rect x="57.5" y="140" width="40" height="12" rx="3" fill={colors.text.productCat} />
        <text x="77.5" y="149" className="hindi bold" fontSize="8" textAnchor="middle" fill={colors.text.productCatText}>{rightPanel.cat4Label}</text>
        <text x="77.5" y="161" className="hindi bold" fontSize="7.5" textAnchor="middle" fill={colors.text.mainText}>{rightPanel.cat4Items[0]}</text>

        <rect x="57.5" y="168" width="40" height="12" rx="3" fill={colors.text.productCat} />
        <text x="77.5" y="177" className="hindi bold" fontSize="8" textAnchor="middle" fill={colors.text.productCatText}>{rightPanel.cat5Label}</text>

        <rect x="42.5" y="196" width="70" height="12" rx="3" fill={colors.text.productCat} />
        <text x="77.5" y="205" className="hindi bold" fontSize="8" textAnchor="middle" fill={colors.text.productCatText}>{rightPanel.cat6Label}</text>

        <rect x="47.5" y="213" width="60" height="12" rx="3" fill={colors.text.productCat} />
        <text x="77.5" y="222" className="hindi bold" fontSize="8" textAnchor="middle" fill={colors.text.productCatText}>{rightPanel.cat7Label}</text>
        <text x="77.5" y="234" className="hindi bold" fontSize="7.5" textAnchor="middle" fill={colors.text.mainText}>{rightPanel.cat6Items[0]}</text>
        <text x="77.5" y="244" className="hindi bold" fontSize="7.5" textAnchor="middle" fill={colors.text.mainText}>{rightPanel.cat6Items[1]}</text>

        <rect x="57.5" y="251" width="40" height="12" rx="3" fill={colors.text.productCat} />
        <text x="77.5" y="260" className="hindi bold" fontSize="8" textAnchor="middle" fill={colors.text.productCatText}>{rightPanel.cat8Label}</text>
        <text x="77.5" y="272" className="hindi bold" fontSize="7.5" textAnchor="middle" fill={colors.text.mainText}>{rightPanel.cat7Items2[0]}</text>
        <text x="77.5" y="282" className="hindi bold" fontSize="7.5" textAnchor="middle" fill={colors.text.mainText}>{rightPanel.cat7Items2[1]}</text>
        <text x="77.5" y="292" className="hindi bold" fontSize="7.5" textAnchor="middle" fill={colors.text.mainText}>{rightPanel.cat7Items2[2]}</text>
        <text x="77.5" y="302" className="hindi bold" fontSize="7.5" textAnchor="middle" fill={colors.text.mainText}>{rightPanel.cat7Items2[3]}</text>

        <rect x="47.5" y="309" width="60" height="12" rx="3" fill={colors.text.productCat} />
        <text x="77.5" y="318" className="hindi bold" fontSize="8" textAnchor="middle" fill={colors.text.productCatText}>{rightPanel.cat8Label}</text>
        <text x="77.5" y="330" className="hindi bold" fontSize="7.5" textAnchor="middle" fill={colors.text.mainText}>{rightPanel.cat8Items[0]}</text>

        <g transform="translate(30, 345)">
          <polygon points="5,0 90,0 95,15 90,30 5,30 0,15" fill={colors.text.calloutBg} />
          <text x="47.5" y="12" className="hindi" fontSize="9" textAnchor="middle" fill="white">{rightPanel.footerCallout}</text>
          <text x="47.5" y="25" className="hindi bold" fontSize="14" textAnchor="middle" fill="white">{rightPanel.footerCalloutName}</text>
        </g>

        <g transform="translate(35, 380)">
          <g transform="translate(5, 0) scale(0.6)">
            <path d="M 10,0 L 20,0 L 15,8 Z" fill="none" stroke={colors.text.mainText} strokeWidth="1.5" />
            <path d="M 2,15 L 8,5 L 14,10 Z" fill="none" stroke={colors.text.mainText} strokeWidth="1.5" />
            <path d="M 18,15 L 24,10 L 30,15 Z" fill="none" stroke={colors.text.mainText} strokeWidth="1.5" />
            <text x="15" y="25" className="english" fontSize="6" textAnchor="middle" fill={colors.text.mainText}>OTHER</text>
          </g>

          <g transform="translate(35, 3) scale(0.5)">
            <circle cx="5" cy="5" r="5" fill="none" stroke={colors.text.mainText} strokeWidth="1" />
            <circle cx="20" cy="5" r="5" fill="none" stroke={colors.text.mainText} strokeWidth="1" />
            <path d="M 10,5 Q 12.5,2 15,5" fill="none" stroke={colors.text.mainText} strokeWidth="1" />
            <line x1="-2" y1="5" x2="0" y2="5" stroke={colors.text.mainText} strokeWidth="1" />
            <line x1="25" y1="5" x2="27" y2="5" stroke={colors.text.mainText} strokeWidth="1" />
            <text x="5" y="6" className="hindi" fontSize="3" textAnchor="middle" fill={colors.text.mainText}>स्वच्छ</text>
            <text x="20" y="6" className="hindi" fontSize="3" textAnchor="middle" fill={colors.text.mainText}>भारत</text>
            <text x="12.5" y="14" className="hindi" fontSize="3" textAnchor="middle" fill={colors.text.mainText}>एक कदम स्वच्छता की ओर</text>
          </g>

          <g transform="translate(65, -2) scale(0.5)">
            <circle cx="10" cy="10" r="10" fill="none" stroke={colors.text.mainText} strokeWidth="0.5" />
            <rect x="6" y="5" width="8" height="10" fill="none" stroke={colors.text.mainText} strokeWidth="1" />
            <path d="M 4,5 L 16,5 M 10,5 L 10,2 M 8,2 L 12,2" stroke={colors.text.mainText} strokeWidth="1" fill="none" />
            <text x="10" y="25" className="english" fontSize="4" textAnchor="middle" fill={colors.text.mainText}>CLEAN &amp; GREEN</text>
          </g>
        </g>
      </DraggableTransform>
    </svg>
  )
}