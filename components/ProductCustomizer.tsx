"use client"

import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Paintbrush,
  ImageIcon,
  Type,
  XCircle,
  Ruler,
  PenTool,
  MoveHorizontal,
  MoveVertical,
  RefreshCcw,
  RotateCw,
  HardHat,
} from "lucide-react"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { colorPalette, textColors, fontSizes, fontFamilies, pickThicknesses } from "@/lib/data"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Textarea } from "@/components/ui/textarea" // Import Textarea

interface ProductCustomizerProps {
  onColorChange: (color: string) => void
  onImageUpload: (files: FileList | null) => void
  onBackSideToggle: (checked: boolean) => void
  onTextChange: (text: string) => void
  onTextColorChange: (color: string) => void
  onFontSizeChange: (size: string) => void
  onFontFamilyChange: (font: string) => void
  onTextOffsetXChange: (offset: number) => void
  onTextOffsetYChange: (offset: number) => void
  onResetTextTransformations: () => void
  onClearText: () => void
  onThicknessChange: (thickness: string) => void
  onEngravingEnableToggle: (checked: boolean) => void
  onEngravingTextChange: (text: string) => void
  onEngravingImageUpload: (file: File | null) => void
  onRemoveEngravingImage: () => void
  onEngravingImageScaleChange: (scale: number) => void
  onResetEngravingImageTransformations: () => void
  onEngravingTextScaleChange: (scale: number) => void // New prop for engraving text scale
  onResetEngravingTextTransformations: () => void // New prop for engraving text reset
  currentPrice: number
  onAddToCart: () => void
  selectedColor: string
  customText: string
  textColor: string
  fontSize: string
  fontFamily: string
  isBackSideSelected: boolean
  textOffsetX: number
  textOffsetY: number
  uploadedImageUrl: string | null
  uploadedEngravingImageUrl: string | null
  selectedThickness: string
  isEngravingEnabled: boolean
  engravingText: string
  imageScale: number
  onImageScaleChange: (scale: number) => void
  imageRotation: number
  onImageRotationChange: (rotation: number) => void
  imageOffsetX: number
  onImageOffsetXChange: (offset: number) => void
  imageOffsetY: number
  onImageOffsetYChange: (offset: number) => void
  onResetImageTransformations: () => void
  textScale: number
  onTextScaleChange: (scale: number) => void
  selectedMaterial: "celluloid" | "metal" | "wood"
  onMaterialChange: (material: "celluloid" | "metal" | "wood") => void
  engravingImageScale: number
  engravingTextScale: number // New prop for engraving text scale
}

export default function ProductCustomizer({
  onColorChange,
  onImageUpload,
  onBackSideToggle,
  onTextChange,
  onTextColorChange,
  onFontSizeChange,
  onFontFamilyChange,
  onTextOffsetXChange,
  onTextOffsetYChange,
  onResetTextTransformations,
  onClearText,
  onThicknessChange,
  onEngravingEnableToggle,
  onEngravingTextChange,
  onEngravingImageUpload,
  onRemoveEngravingImage,
  onEngravingImageScaleChange,
  onResetEngravingImageTransformations,
  onEngravingTextScaleChange, // New
  onResetEngravingTextTransformations, // New
  currentPrice,
  onAddToCart,
  selectedColor,
  customText,
  textColor,
  fontSize,
  fontFamily,
  isBackSideSelected,
  textOffsetX,
  textOffsetY,
  uploadedImageUrl,
  uploadedEngravingImageUrl,
  selectedThickness,
  isEngravingEnabled,
  engravingText,
  imageScale,
  onImageScaleChange,
  imageRotation,
  onImageRotationChange,
  imageOffsetX,
  onImageOffsetXChange,
  imageOffsetY,
  onImageOffsetYChange,
  onResetImageTransformations,
  textScale,
  onTextScaleChange,
  selectedMaterial,
  onMaterialChange,
  engravingImageScale,
  engravingTextScale, // New
}: ProductCustomizerProps) {
  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      onImageUpload(e.target.files)
    } else {
      onImageUpload(null)
    }
  }

  const handleRemoveImage = () => {
    const fileInput = document.getElementById("image-upload") as HTMLInputElement
    if (fileInput) {
      fileInput.value = ""
    }
    onImageUpload(null)
  }

  const handleEngravingFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onEngravingImageUpload(e.target.files[0])
    } else {
      onEngravingImageUpload(null)
    }
  }

  const handleRemoveEngravingImageClick = () => {
    const fileInput = document.getElementById("engraving-image-upload") as HTMLInputElement
    if (fileInput) {
      fileInput.value = ""
    }
    onRemoveEngravingImage()
  }

  const isEngravingAvailableForMaterial = selectedMaterial === "metal" || selectedMaterial === "wood"
  const isMainPickDesignAvailable = selectedMaterial === "celluloid"

  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Customize Your Pick</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Pick Material Selection */}
        <Accordion type="single" collapsible defaultValue="pick-material" className="w-full">
          <AccordionItem value="pick-material">
            <AccordionTrigger className="text-lg font-semibold flex items-center gap-2">
              <HardHat className="w-4 h-4" /> Pick Material
            </AccordionTrigger>
            <AccordionContent className="space-y-6 p-4 border rounded-lg bg-muted/20">
              <div className="space-y-2">
                <Label htmlFor="pick-material-select" className="flex items-center gap-2">
                  Select Material
                </Label>
                <Select value={selectedMaterial} onValueChange={onMaterialChange}>
                  <SelectTrigger id="pick-material-select" className="py-3 px-4">
                    <SelectValue placeholder="Select material" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="celluloid">Celluloid (Standard)</SelectItem>
                    <SelectItem value="metal">Metal (Engravable)</SelectItem>
                    <SelectItem value="wood">Wood (Engravable)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* Main Pick Design (Celluloid specific) */}
        <Accordion type="single" collapsible defaultValue="main-design" className="w-full">
          <AccordionItem value="main-design">
            <AccordionTrigger className="text-lg font-semibold flex items-center gap-2">
              <Paintbrush className="w-4 h-4" /> Main Pick Design
            </AccordionTrigger>
            <AccordionContent className="space-y-6 p-4 border rounded-lg bg-muted/20">
              {!isMainPickDesignAvailable && (
                <p className="text-sm text-muted-foreground italic">
                  Main pick design options are available for Celluloid picks.
                </p>
              )}
              <div className={isMainPickDesignAvailable ? "" : "opacity-50 pointer-events-none"}>
                {/* Color Customization */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">Pick Color</Label>
                  <div className="flex flex-wrap gap-2">
                    {colorPalette.map((color) => (
                      <Button
                        key={color.hex}
                        variant="outline"
                        size="icon"
                        className={`w-10 h-10 rounded-full border-2 ${
                          selectedColor === color.hex ? "ring-2 ring-primary ring-offset-2" : ""
                        }`}
                        style={{ backgroundColor: color.hex }}
                        onClick={() => onColorChange(color.hex)}
                        aria-label={`Select ${color.name} color`}
                      />
                    ))}
                  </div>
                </div>

                {/* Pick Thickness */}
                <div className="space-y-2">
                  <Label htmlFor="pick-thickness" className="flex items-center gap-2">
                    <Ruler className="w-4 h-4" />
                    Pick Thickness
                  </Label>
                  <Select value={selectedThickness} onValueChange={onThicknessChange}>
                    <SelectTrigger id="pick-thickness" className="py-3 px-4">
                      <SelectValue placeholder="Select thickness" />
                    </SelectTrigger>
                    <SelectContent>
                      {pickThicknesses.map((thickness) => (
                        <SelectItem key={thickness.value} value={thickness.value}>
                          {thickness.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Image Upload */}
                <div className="space-y-2">
                  <Label htmlFor="image-upload" className="flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" />
                    Upload Custom Image
                  </Label>
                  <Input
                    id="image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleImageFileChange}
                    multiple
                    className="py-3 px-4"
                  />
                  {uploadedImageUrl && (
                    <Button variant="outline" onClick={handleRemoveImage} className="py-2 px-4 bg-transparent">
                      Remove Image
                    </Button>
                  )}
                  <p className="text-sm text-muted-foreground">
                    Your image will be resized to fit the pick. For best results, use a high-resolution image with a
                    clear subject.
                  </p>
                  <p className="text-sm text-red-500">
                    For optimal results, we advise removing the background from your image before uploading. You can use{" "}
                    <a
                      href="https://www.remove.bg/upload"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline"
                    >
                      remove.bg
                    </a>{" "}
                    for this purpose.
                  </p>

                  {uploadedImageUrl && (
                    <div className="space-y-4 p-4 border rounded-lg bg-muted/20">
                      <h3 className="text-lg font-semibold flex items-center gap-2">
                        <ImageIcon className="w-4 h-4" /> Image Adjustments
                      </h3>
                      <div className="space-y-2">
                        <Label htmlFor="image-scale" className="flex items-center gap-2">
                          <Ruler className="w-4 h-4" /> Scale: {Math.round(imageScale * 100)}%
                        </Label>
                        <Input
                          id="image-scale"
                          type="range"
                          min="0.1"
                          max="2.0"
                          step="0.05"
                          value={imageScale}
                          onChange={(e) => onImageScaleChange(Number.parseFloat(e.target.value))}
                          className="py-3 px-4"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="image-rotation" className="flex items-center gap-2">
                          <RotateCw className="w-4 h-4" /> Rotation: {Math.round(imageRotation)}°
                        </Label>
                        <Input
                          id="image-rotation"
                          type="range"
                          min="0"
                          max="360"
                          step="1"
                          value={imageRotation}
                          onChange={(e) => onImageRotationChange(Number.parseFloat(e.target.value))}
                          className="py-3 px-4"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="image-offset-x" className="flex items-center gap-2">
                          <MoveHorizontal className="w-4 h-4" /> Horizontal Position: {Math.round(imageOffsetX)}%
                        </Label>
                        <Input
                          id="image-offset-x"
                          type="range"
                          min="-50"
                          max="50"
                          step="1"
                          value={imageOffsetX}
                          onChange={(e) => onImageOffsetXChange(Number.parseFloat(e.target.value))}
                          className="py-3 px-4"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="image-offset-y" className="flex items-center gap-2">
                          <MoveVertical className="w-4 h-4" /> Vertical Position: {Math.round(imageOffsetY)}%
                        </Label>
                        <Input
                          id="image-offset-y"
                          type="range"
                          min="-50"
                          max="50"
                          step="1"
                          value={imageOffsetY}
                          onChange={(e) => onImageOffsetYChange(Number.parseFloat(e.target.value))}
                          className="py-3 px-4"
                        />
                      </div>
                      <Button onClick={onResetImageTransformations} className="w-full mt-4 py-2 px-4">
                        <RefreshCcw className="w-4 h-4 mr-2" />
                        Reset Image Adjustments
                      </Button>
                    </div>
                  )}
                </div>

                {/* Text Customization */}
                <div className="space-y-2">
                  <Label className="flex items-center gap-2">
                    <Type className="w-4 h-4" />
                    Custom Text
                  </Label>
                  <div className="relative">
                    <Textarea // Changed from Input to Textarea
                      id="custom-text"
                      placeholder="Enter your text here"
                      value={customText}
                      onChange={(e) => onTextChange(e.target.value)}
                      className="pr-10 py-3 px-4 min-h-[80px]" // Added min-h for textarea
                    />
                    {customText && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={onClearText}
                        className="absolute right-1 top-1/2 -translate-y-1/2 h-8 w-8 text-muted-foreground hover:text-foreground"
                        aria-label="Clear text"
                      >
                        <XCircle className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="text-color">Text Color</Label>
                      <Select value={textColor} onValueChange={onTextColorChange}>
                        <SelectTrigger id="text-color" className="py-3 px-4">
                          <SelectValue placeholder="Select color" />
                        </SelectTrigger>
                        <SelectContent>
                          {textColors.map((color) => (
                            <SelectItem key={color.hex} value={color.hex}>
                              <div className="flex items-center gap-2">
                                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: color.hex }} />
                                {color.name}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="font-size">Font Size</Label>
                      <Select value={fontSize} onValueChange={onFontSizeChange}>
                        <SelectTrigger id="font-size" className="py-3 px-4">
                          <SelectValue placeholder="Select size" />
                        </SelectTrigger>
                        <SelectContent>
                          {fontSizes.map((size) => (
                            <SelectItem key={size.value} value={size.value}>
                              {size.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="font-family">Font Family</Label>
                    <Select value={fontFamily} onValueChange={onFontFamilyChange}>
                      <SelectTrigger id="font-family" className="py-3 px-4">
                        <SelectValue placeholder="Select font" />
                      </SelectTrigger>
                      <SelectContent>
                        {fontFamilies.map((font) => (
                          <SelectItem key={font.value} value={font.value}>
                            {font.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {customText && (
                    <Accordion type="single" collapsible className="w-full">
                      <AccordionItem value="text-position">
                        <AccordionTrigger className="text-lg font-semibold flex items-center gap-2">
                          <Type className="w-4 h-4" /> Text Position & Scale
                        </AccordionTrigger>
                        <AccordionContent className="space-y-4 p-4 border rounded-lg bg-muted/20">
                          <div className="space-y-2">
                            <Label htmlFor="text-scale" className="flex items-center gap-2">
                              <Ruler className="w-4 h-4" /> Text Scale: {Math.round(textScale * 100)}%
                            </Label>
                            <Input
                              id="text-scale"
                              type="range"
                              min="0.1"
                              max="2.0"
                              step="0.05"
                              value={textScale}
                              onChange={(e) => onTextScaleChange(Number.parseFloat(e.target.value))}
                              className="py-3 px-4"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="text-offset-x" className="flex items-center gap-2">
                              <MoveHorizontal className="w-4 h-4" /> Horizontal Position: {Math.round(textOffsetX)}%
                            </Label>
                            <Input
                              id="text-offset-x"
                              type="range"
                              min="-50"
                              max="50"
                              step="1"
                              value={textOffsetX}
                              onChange={(e) => onTextOffsetXChange(Number.parseFloat(e.target.value))}
                              className="py-3 px-4"
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="text-offset-y" className="flex items-center gap-2">
                              <MoveVertical className="w-4 h-4" /> Vertical Position: {Math.round(textOffsetY)}%
                            </Label>
                            <Input
                              id="text-offset-y"
                              type="range"
                              min="-50"
                              max="50"
                              step="1"
                              value={textOffsetY}
                              onChange={(e) => onTextOffsetYChange(Number.parseFloat(e.target.value))}
                              className="py-3 px-4"
                            />
                          </div>
                          <Button onClick={onResetTextTransformations} className="w-full mt-4 py-2 px-4">
                            <RefreshCcw className="w-4 h-4 mr-2" />
                            Reset Text Position
                          </Button>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  )}
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* Simplified Custom Engraving (Wood & Metal Picks) */}
        <Accordion type="single" collapsible className="w-full">
          <AccordionItem value="engraving">
            <AccordionTrigger className="text-lg font-semibold flex items-center gap-2">
              <PenTool className="w-4 h-4" /> Custom Engraving (Wood & Metal Picks)
            </AccordionTrigger>
            <AccordionContent className="space-y-4 p-4 border rounded-lg bg-muted/20">
              {!isEngravingAvailableForMaterial && (
                <p className="text-sm text-muted-foreground italic">
                  Engraving options are available only for Metal and Wood picks. Please select one of these materials to
                  enable engraving.
                </p>
              )}
              <div className={isEngravingAvailableForMaterial ? "" : "opacity-50 pointer-events-none"}>
                <div className="flex items-center space-x-2 mb-2">
                  <Checkbox
                    id="enable-engraving"
                    checked={isEngravingEnabled}
                    onCheckedChange={onEngravingEnableToggle}
                    disabled={!isEngravingAvailableForMaterial}
                  />
                  <Label
                    htmlFor="enable-engraving"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Enable Engraving (+€5.00)
                  </Label>
                </div>
                <Textarea // Changed from Input to Textarea
                  id="engraving-text"
                  placeholder="Enter engraving text here"
                  value={engravingText}
                  onChange={(e) => onEngravingTextChange(e.target.value)}
                  disabled={!isEngravingEnabled || !isEngravingAvailableForMaterial}
                  className="py-3 px-4 min-h-[80px]" // Added min-h for textarea
                />
                <p className="text-sm text-muted-foreground mt-2">
                  Engraving text will be rendered in a simple, clear font.
                </p>

                {isEngravingEnabled && engravingText && (
                  <div className="space-y-4 p-4 border rounded-lg bg-muted/20">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <Type className="w-4 h-4" /> Engraving Text Adjustments
                    </h3>
                    <div className="space-y-2">
                      <Label htmlFor="engraving-text-scale" className="flex items-center gap-2">
                        <Ruler className="w-4 h-4" /> Scale: {Math.round(engravingTextScale * 100)}%
                      </Label>
                      <Input
                        id="engraving-text-scale"
                        type="range"
                        min="0.1"
                        max="2.0"
                        step="0.05"
                        value={engravingTextScale}
                        onChange={(e) => onEngravingTextScaleChange(Number.parseFloat(e.target.value))}
                        className="py-3 px-4"
                      />
                    </div>
                    <Button onClick={onResetEngravingTextTransformations} className="w-full mt-4 py-2 px-4">
                      <RefreshCcw className="w-4 h-4 mr-2" />
                      Reset Engraving Text Adjustments
                    </Button>
                  </div>
                )}

                {/* Engraving Image Upload */}
                <div className="space-y-2 mt-4">
                  <Label htmlFor="engraving-image-upload" className="flex items-center gap-2">
                    <ImageIcon className="w-4 h-4" />
                    Upload Engraving Image
                  </Label>
                  <Input
                    id="engraving-image-upload"
                    type="file"
                    accept="image/*"
                    onChange={handleEngravingFileChange}
                    disabled={!isEngravingEnabled || !isEngravingAvailableForMaterial}
                    className="py-3 px-4"
                  />
                  {uploadedEngravingImageUrl && (
                    <Button
                      variant="outline"
                      onClick={handleRemoveEngravingImageClick}
                      disabled={!isEngravingEnabled || !isEngravingAvailableForMaterial}
                      className="py-2 px-4 bg-transparent"
                    >
                      Remove Engraving Image
                    </Button>
                  )}
                  <p className="text-sm text-muted-foreground">
                    For best engraving results, we recommend uploading simple line art or black and white images.
                    Complex images may not engrave clearly.
                  </p>
                </div>

                {uploadedEngravingImageUrl && (
                  <div className="space-y-4 p-4 border rounded-lg bg-muted/20">
                    <h3 className="text-lg font-semibold flex items-center gap-2">
                      <ImageIcon className="w-4 h-4" /> Engraving Image Adjustments
                    </h3>
                    <div className="space-y-2">
                      <Label htmlFor="engraving-image-scale" className="flex items-center gap-2">
                        <Ruler className="w-4 h-4" /> Scale: {Math.round(engravingImageScale * 100)}%
                      </Label>
                      <Input
                        id="engraving-image-scale"
                        type="range"
                        min="0.1"
                        max="2.0"
                        step="0.05"
                        value={engravingImageScale}
                        onChange={(e) => onEngravingImageScaleChange(Number.parseFloat(e.target.value))}
                        className="py-3 px-4"
                      />
                    </div>
                    <Button onClick={onResetEngravingImageTransformations} className="w-full mt-4 py-2 px-4">
                      <RefreshCcw className="w-4 h-4 mr-2" />
                      Reset Engraving Image Adjustments
                    </Button>
                  </div>
                )}
              </div>
            </AccordionContent>
          </AccordionItem>
        </Accordion>

        {/* Front/Back Option */}
        <div className="flex items-center space-x-2">
          <Checkbox id="back-side" checked={isBackSideSelected} onCheckedChange={onBackSideToggle} />
          <Label
            htmlFor="back-side"
            className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
          >
            Add Back Side Design (+€3.00)
          </Label>
        </div>

        {/* Add to Cart */}
        <Button onClick={onAddToCart} size="lg" className="w-full text-lg py-3 px-4">
          Add to Cart - €{currentPrice.toFixed(2)}
        </Button>
      </CardContent>
    </Card>
  )
}
