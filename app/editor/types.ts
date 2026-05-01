export interface BadgePosition {
  naturalBadge: { x: number; y: number }
  isoBadge: { x: number; y: number }
  houseBadge: { x: number; y: number }
  niamLogo: { x: number; y: number }
}

export interface CenterPanelText {
  logoHindi: string
  logoEnglish: string
  logoSunrise: string
  titleHindi: string
  titleEnglish: string
  titleHindiSub: string
  netWeightLabel: string
  netWeightValue: string
  positions?: BadgePosition
}

export interface LeftPanelText {
  netWeight: string
  netWeightValue: string
  ingredients: string
  ingredientsValue: string
  mrpLabel: string
  mrpNote: string
  mrpUnit: string
  mrpUnitNote: string
  batchNo: string
  batchNoValue: string
  packedOn: string
  packedOnValue: string
  useBy: string
  useByValue: string
  manufacturerLabel: string
  companyName: string
  address: string
  fssaiLabel: string
  fssaiLicNo: string
  feedbackEmail: string
  feedbackWebsite: string
  feedbackPhone: string
  feedbackWrite: string
  feedbackAddress1: string
  feedbackAddress2: string
  storageInstructions: string
  storageNote: string
  disclaimer: string
  disclaimerNote: string
  disclaimerNote2: string
  footerNIAM: string
  footerNIAM2: string
  footerNIAM3: string
  bottomText1: string
  bottomText2: string
  bottomText3: string
  bottomText4: string
  bottomText5: string
  bottomTextHindi: string
}

export interface NutritionRow {
  label: string
  per100g: string
  dailyValue: string
}

export interface LeftPanelNutrition {
  header: string
  headerNote: string
  per100gCol: string
  dailyValueCol: string
  rows: NutritionRow[]
  vitamins: string
  vitamins2: string
  vitamins3: string
  disclaimer: string
  disclaimer2: string
}

export interface RightPanelText {
  headerCategory: string
  headerProducts: string
  cat1Label: string
  cat1Items: string[]
  cat2Label: string
  cat3Label: string
  cat3Items: string[]
  cat4Label: string
  cat4Items: string[]
  cat5Label: string
  cat6Label: string
  cat6Items: string[]
  cat7Label: string
  cat7Items: string[]
  cat7Items2: string[]
  cat7Items3: string[]
  cat8Label: string
  cat8Items: string[]
  footerCallout: string
  footerCalloutName: string
}

export interface BackgroundColors {
  leftSeam: string
  leftPanel: string
  leftPanelTrim: string
  centerPanel: string
  rightPanel: string
  rightPanelTrim: string
  rightSeam: string
  sidePanelBar: string
  sidePanelBarYellow: string
}

export interface LogoColors {
  logoGradientTop: string
  logoGradientBottom: string
  logoSunrise: string
  logoTextBlue: string
  logoBorder: string
  logoDot: string
}

export interface AccentColors {
  wheatGrain: string
  wheatStroke: string
  wheatStalk: string
  diamondBg: string
  diamondBorder: string
  naturalBadge: string
  isoCircle: string
  isoInner: string
  isoTriangle: string
  houseBadge: string
  houseRoof: string
  houseStroke: string
  houseDoor: string
  vegIcon: string
  vegIconFill: string
}

export interface TextColors {
  mainText: string
  accentText: string
  headerBox: string
  productCat: string
  productCatText: string
  fssaiStroke: string
  niamCircle: string
  niamPath: string
  calloutBg: string
  footerBlue: string
}

export interface SVGColors {
  background: BackgroundColors
  logo: LogoColors
  accent: AccentColors
  text: TextColors
}

export interface SVGLiveConfig {
  centerPanel: CenterPanelText
  leftPanel: LeftPanelText
  nutrition: LeftPanelNutrition
  rightPanel: RightPanelText
  colors: SVGColors
}