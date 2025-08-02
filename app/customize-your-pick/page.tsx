"use client"

import { CardContent, CardFooter } from "@/components/ui/card"
import { CardHeader } from "@/components/ui/card"
import { useState, useCallback, useEffect, useRef } from "react"
import { useCart } from "@/components/cart-context"
import { toast } from "sonner"
import ProductCustomizer from "@/components/ProductCustomizer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, Minus, RefreshCcw, Download, Mail } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Image from "next/image"
import html2canvas from "html2canvas"
import { pickColorMappings, basePickPrice, backSideCost, engravingCost } from "@/lib/data"

// Define the structure for a saved design
interface SavedDesign {
  id: string
  name: string
  pickColor: string
  isBackSideSelected: boolean
  customText: string
  textColor: string
  fontSize: string
  fontFamily: string
  imageScale: number
  imageRotation: number
  imageOffsetX: number
  imageOffsetY: number
  textOffsetX: number
  textOffsetY: number
  textScale: number
  customImageUrls: string[]
  isEngravingEnabled: boolean
  engravingText: string
  engravingImageUrl?: string
  engravingImageScale?: number
  engravingTextScale?: number // New: for engraving text scale
  selectedMaterial: "celluloid" | "metal" | "wood"
}

export default function CustomizeYourPickPage() {
  const { addItem } = useCart()

  const [selectedMaterial, setSelectedMaterial] = useState<"celluloid" | "metal" | "wood">("celluloid")
  const [pickColor, setPickColor] = useState("#FFFFFF") // Default white for celluloid
  const [uploadedImages, setUploadedImages] = useState<{ id: string; url: string }[]>([])
  const [isBackSideSelected, setIsBackSideSelected] = useState(false)
  const [customText, setCustomText] = useState("")
  const [textColor, setTextColor] = useState("#000000")
  const [fontSize, setFontSize] = useState("36px")
  const [fontFamily, setFontFamily] = useState("sans-serif")
  const [pickThickness, setPickThickness] = useState("0.71mm")
  const [zoomLevel, setZoomLevel] = useState(1)

  // States for image transformations (apply to both main and engraving images)
  const [imageScale, setImageScale] = useState(1)
  const [imageRotation, setImageRotation] = useState(0)
  const [imageOffsetX, setImageOffsetX] = useState(0)
  const [imageOffsetY, setImageOffsetY] = useState(0)

  // States for text transformations
  const [textOffsetX, setTextOffsetX] = useState(0)
  const [textOffsetY, setTextOffsetY] = useState(0)
  const [textScale, setTextScale] = useState(1)

  // States for engraving (only relevant for metal/wood)
  const [isEngravingEnabled, setIsEngravingEnabled] = useState(false) // Managed by useEffect below
  const [engravingText, setEngravingText] = useState("")
  const [uploadedEngravingImage, setUploadedEngravingImage] = useState<{ id: string; url: string } | null>(null)
  const [engravingImageScale, setEngravingImageScale] = useState(1)
  const [engravingTextScale, setEngravingTextScale] = useState(1) // New state for engraving text scale

  // States for saving/loading designs
  const [savedDesigns, setSavedDesigns] = useState<SavedDesign[]>([])
  const [designName, setDesignName] = useState("")
  const [selectedDesignId, setSelectedDesignId] = useState<string | null>(null)

  // Ref for the 2D viewer card to capture its content
  const pickViewerRef = useRef<HTMLDivElement>(null)
  // New ref specifically for the pick content to be downloaded
  const pickContentRef = useRef<HTMLDivElement>(null)

  // Load designs from localStorage on component mount
  useEffect(() => {
    const storedDesigns = localStorage.getItem("customPickDesigns")
    if (storedDesigns) {
      setSavedDesigns(JSON.parse(storedDesigns))
    }
  }, [])

  // Save designs to localStorage whenever savedDesigns changes
  useEffect(() => {
    localStorage.setItem("customPickDesigns", JSON.stringify(savedDesigns))
  }, [savedDesigns])

  // Effect to manage engraving state based on material selection
  useEffect(() => {
    if (selectedMaterial === "celluloid") {
      setIsEngravingEnabled(false) // Disable engraving for celluloid
      setEngravingText("") // Clear engraving text
      if (uploadedEngravingImage) {
        URL.revokeObjectURL(uploadedEngravingImage.url)
        setUploadedEngravingImage(null) // Clear engraving image
      }
      setEngravingImageScale(1) // Reset engraving image scale
      setEngravingTextScale(1) // Reset engraving text scale
    } else if (selectedMaterial === "metal" || selectedMaterial === "wood") {
      setIsEngravingEnabled(true) // Always enable when material supports it
    }
  }, [selectedMaterial, uploadedEngravingImage])

  // Determine if engraving is currently active based on material selection AND explicit toggle
  const isEngravingActive = isEngravingEnabled && (selectedMaterial === "metal" || selectedMaterial === "wood")

  const currentPrice =
    basePickPrice +
    (isBackSideSelected ? backSideCost : 0) +
    (isEngravingActive && (engravingText || uploadedEngravingImage) ? engravingCost : 0)

  const handleAddToCart = useCallback(async () => {
    let pickImageBase64: string | undefined = undefined
    if (pickContentRef.current) {
      // Use pickContentRef for capture
      try {
        const canvas = await html2canvas(pickContentRef.current, {
          useCORS: true,
          allowTaint: true,
          backgroundColor: null, // Transparent background
          scale: 2, // Increase scale for better quality
        })
        pickImageBase64 = canvas.toDataURL("image/png")
      } catch (error) {
        console.error("Error capturing pick image for cart:", error)
        toast.error("Failed to capture pick image for cart. Please try again.")
        return // Prevent adding to cart if image capture fails
      }
    }

    const customizedPick = {
      id: `custom-pick-${Date.now()}`, // Unique ID for each custom pick
      name: `Custom ${selectedMaterial.charAt(0).toUpperCase() + selectedMaterial.slice(1)} Pick`,
      price: currentPrice,
      quantity: 1,
      image: pickImageBase64 || "/placeholder.svg", // Use the captured image or a placeholder
      customization: {
        material: selectedMaterial,
        color: selectedMaterial === "celluloid" ? pickColor : "N/A", // Only celluloid has color
        customImage: uploadedImages.length > 0 ? "Multiple images uploaded" : "No",
        backSide: isBackSideSelected ? "Yes" : "No",
        customText: customText ? customText : "No",
        textColor: customText ? textColor : undefined,
        fontSize: customText ? fontSize : undefined,
        fontFamily: customText ? fontFamily : undefined,
        thickness: pickThickness,
        imageScale: imageScale,
        imageRotation: imageRotation,
        imageOffsetX: imageOffsetX,
        imageOffsetY: imageOffsetY,
        textOffsetX: textOffsetX,
        textOffsetY: textOffsetY,
        textScale: textScale,
        engravingText: isEngravingActive && engravingText ? engravingText : undefined,
        engravingImage: isEngravingActive && uploadedEngravingImage ? uploadedEngravingImage.url : undefined,
        engravingImageScale: isEngravingActive && uploadedEngravingImage ? engravingImageScale : undefined,
        engravingTextScale: isEngravingActive && engravingText ? engravingTextScale : undefined, // Add engraving text scale
      },
    }
    addItem(customizedPick)
    toast.success("Custom pick added to cart!")
  }, [
    addItem,
    currentPrice,
    selectedMaterial,
    pickColor,
    uploadedImages,
    isBackSideSelected,
    customText,
    textColor,
    fontSize,
    fontFamily,
    pickThickness,
    imageScale,
    imageRotation,
    imageOffsetX,
    imageOffsetY,
    textOffsetX,
    textOffsetY,
    textScale,
    engravingText,
    uploadedEngravingImage,
    engravingImageScale,
    engravingTextScale, // Added
    isEngravingActive,
  ])

  // Get the base pick image URL based on the selected material and color
  const getBasePickImage = () => {
    if (selectedMaterial === "metal") {
      return "/pana_de_metal-removebg-preview.png"
    } else if (selectedMaterial === "wood") {
      return "/pana_lemn-removebg-preview.png"
    } else {
      // Celluloid
      return pickColorMappings.find((m) => m.hex === pickColor)?.imagePath || "/pana_alba-removebg-preview.png"
    }
  }

  const basePickImageUrl = getBasePickImage()

  // Determine the mask image based on the selected pick color, defaulting to 'contain'
  const currentPickSizeStyle = pickColorMappings.find((m) => m.hex === pickColor)?.displaySize || "contain"
  const maskImageUrl = "/pana_alba-removebg-preview.png" // Mask is generic for pick shape

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.1, 2.0)) // Max zoom 200%
  }

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 0.1, 0.5)) // Min zoom 50%
  }

  const handleResetZoom = () => {
    setZoomLevel(1) // Reset to 100%
  }

  const handleResetImageTransformations = () => {
    setImageScale(1)
    setImageRotation(0)
    setImageOffsetX(0)
    setImageOffsetY(0)
    toast.info("Image adjustments reset.")
  }

  const handleClearText = () => {
    setCustomText("")
    setTextOffsetX(0) // Reset text position when cleared
    setTextOffsetY(0) // Reset text position when cleared
    setTextScale(1) // Reset text scale when cleared
    toast.info("Custom text cleared.")
  }

  const handleSaveDesign = () => {
    if (!designName.trim()) {
      toast.error("Please enter a name for your design.")
      return
    }

    const newDesign: SavedDesign = {
      id: `design-${Date.now()}`,
      name: designName,
      pickColor,
      isBackSideSelected,
      customText,
      textColor,
      fontSize,
      fontFamily,
      pickThickness,
      imageScale,
      imageRotation,
      imageOffsetX,
      imageOffsetY,
      textOffsetX,
      textOffsetY,
      textScale,
      customImageUrls: uploadedImages.map((img) => img.url),
      isEngravingEnabled, // Save isEngravingEnabled
      engravingText,
      engravingImageUrl: uploadedEngravingImage?.url, // Save engraving image URL
      engravingImageScale: engravingImageScale, // Save engraving image scale
      engravingTextScale: engravingTextScale, // Save engraving text scale
      selectedMaterial, // Save selected material
    }

    setSavedDesigns((prev) => [...prev, newDesign])
    setDesignName("") // Clear input after saving
    toast.success(`Design "${newDesign.name}" saved!`)
  }

  const handleLoadDesign = () => {
    if (!selectedDesignId) {
      toast.error("Please select a design to load.")
      return
    }

    const designToLoad = savedDesigns.find((design) => design.id === selectedDesignId)
    if (designToLoad) {
      setSelectedMaterial(designToLoad.selectedMaterial || "celluloid")
      setPickColor(designToLoad.pickColor)
      setIsBackSideSelected(designToLoad.isBackSideSelected)
      setCustomText(designToLoad.customText)
      setTextColor(designToLoad.textColor)
      setFontSize(designToLoad.fontSize)
      setFontFamily(designToLoad.fontFamily)
      setPickThickness(designToLoad.pickThickness || "0.71mm")
      setImageScale(designToLoad.imageScale)
      setImageRotation(designToLoad.imageRotation)
      setImageOffsetX(designToLoad.imageOffsetX)
      setImageOffsetY(designToLoad.imageOffsetY)
      setTextOffsetX(designToLoad.textOffsetX || 0)
      setTextOffsetY(designToLoad.textOffsetY || 0)
      setTextScale(designToLoad.textScale || 1)
      setIsEngravingEnabled(designToLoad.isEngravingEnabled || false) // Load isEngravingEnabled
      setEngravingText(designToLoad.engravingText || "")
      // When loading, we can't re-create File objects from URLs, so we clear and inform the user.
      setUploadedImages([])
      if (uploadedEngravingImage) URL.revokeObjectURL(uploadedEngravingImage.url) // Clean up existing
      setUploadedEngravingImage(
        designToLoad.engravingImageUrl ? { id: "loaded-engraving", url: designToLoad.engravingImageUrl } : null,
      )
      setEngravingImageScale(designToLoad.engravingImageScale || 1)
      setEngravingTextScale(designToLoad.engravingTextScale || 1) // Load engraving text scale
      toast.info(`Design "${designToLoad.name}" loaded. Please re-upload any custom images.`)
    } else {
      toast.error("Selected design not found.")
    }
  }

  const handleDeleteDesign = () => {
    if (!selectedDesignId) {
      toast.error("Please select a design to delete.")
      return
    }

    const designToDelete = savedDesigns.find((design) => design.id === selectedDesignId)
    if (designToDelete) {
      setSavedDesigns((prev) => prev.filter((design) => design.id !== selectedDesignId))
      setSelectedDesignId(null) // Clear selection
      toast.success(`Design "${designToDelete.name}" deleted.`)
    } else {
      toast.error("Selected design not found.")
    }
  }

  const handleDownloadDesign = async () => {
    if (pickContentRef.current) {
      // Use pickContentRef for capture
      toast.info("Generating image for download...")
      try {
        const canvas = await html2canvas(pickContentRef.current, {
          useCORS: true,
          allowTaint: true,
          backgroundColor: null, // Transparent background
          scale: 2, // Increase scale for better quality
        })

        const image = canvas.toDataURL("image/png")
        const link = document.createElement("a")
        link.href = image
        link.download = "custom-pick-design.png"
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
        toast.success("Design downloaded successfully!")
      } catch (error) {
        console.error("Error generating image:", error)
        toast.error("Failed to download design. Please try again.")
      }
    } else {
      toast.error("Could not find the design viewer to capture.")
    }
  }

  const handleImageUpload = (files: FileList | null) => {
    if (uploadedImages.length > 0) {
      uploadedImages.forEach((img) => URL.revokeObjectURL(img.url)) // Clean up old object URLs
    }
    if (files && files.length > 0) {
      const newImages = Array.from(files).map((file) => ({
        id: `${file.name}-${Date.now()}`, // Unique ID for each image
        url: URL.createObjectURL(file),
      }))
      setUploadedImages(newImages) // Replace existing images
    } else {
      setUploadedImages([])
    }
  }

  const handleEngravingImageUpload = (file: File | null) => {
    if (uploadedEngravingImage) {
      URL.revokeObjectURL(uploadedEngravingImage.url) // Clean up old object URL
    }
    if (file) {
      setUploadedEngravingImage({ id: `${file.name}-${Date.now()}`, url: URL.createObjectURL(file) })
    } else {
      setUploadedEngravingImage(null)
    }
  }

  const handleRemoveEngravingImage = () => {
    if (uploadedEngravingImage) {
      URL.revokeObjectURL(uploadedEngravingImage.url)
      setUploadedEngravingImage(null)
      setEngravingImageScale(1) // Reset scale when image is removed
      toast.info("Engraving image removed.")
    }
  }

  const handleResetEngravingImageTransformations = () => {
    setEngravingImageScale(1)
    toast.info("Engraving image adjustments reset.")
  }

  const handleResetEngravingTextTransformations = () => {
    setEngravingTextScale(1)
    toast.info("Engraving text adjustments reset.")
  }

  const handleRemoveAllImages = () => {
    uploadedImages.forEach((img) => URL.revokeObjectURL(img.url)) // Clean up object URLs
    setUploadedImages([])
    toast.info("All custom images removed.")
  }

  const handleRemoveAllTexts = () => {
    setCustomText("")
    setTextOffsetX(0)
    setTextOffsetY(0)
    setTextScale(1)
    setEngravingText("") // Clear engraving text
    // Do NOT touch isEngravingEnabled as it's material-dependent
    if (uploadedEngravingImage) {
      URL.revokeObjectURL(uploadedEngravingImage.url)
      setUploadedEngravingImage(null)
    }
    setEngravingImageScale(1) // Reset engraving image scale
    setEngravingTextScale(1) // Reset engraving text scale
    toast.info("All custom texts & engravings removed.")
  }

  const processImageSrc = "/cum e facut.png"

  const handleResetTextTransformations = () => {
    setTextOffsetX(0)
    setTextOffsetY(0)
    setTextScale(1)
    toast.info("Text adjustments reset.")
  }

  // Determine engraving text color based on material for better visibility
  // Changed to a fixed black color for better visibility
  const engravingTextColor = "#000000"

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center space-y-4 mb-12">
          <h1 className="text-4xl font-bold">Customize Your Pick</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            This is the place where you turn your imagination into reality.
          </p>
        </div>

        {/* Main layout container: Always flex-row, with fixed height for scrollable content */}
        {/* This ensures the pick viewer is always on the left and the controls are scrollable on the right */}
        <div className="flex flex-row gap-4 md:gap-8 items-start h-[calc(100vh-120px)] md:h-[calc(100vh-64px)] overflow-hidden">
          {/* Column 1: Pick Viewer - fixed width, sticky */}
          <div className="flex-shrink-0 w-1/2 sm:w-2/5 md:w-1/3 lg:w-1/2 xl:w-2/5 h-full relative">
            <div className="sticky top-0 flex flex-col gap-6 h-full">
              <div className="relative flex items-center justify-center p-2 sm:p-4 bg-muted/30 rounded-lg shadow-lg min-h-[200px] sm:min-h-[300px] md:min-h-[400px] lg:min-h-[500px] flex-grow">
                <Card
                  ref={pickViewerRef}
                  className="flex flex-col items-center justify-center p-2 sm:p-4 bg-muted/30 aspect-square relative overflow-hidden w-full max-w-[500px] max-h-[500px]"
                >
                  <div
                    ref={pickContentRef} // This is the ref for the content to be downloaded
                    className="relative w-full h-full flex items-center justify-center transition-transform duration-100 ease-out"
                    style={{
                      boxShadow: "0px 4px 15px rgba(0, 0, 0, 0.2), 0px 0px 8px rgba(0, 0, 0, 0.1) inset",
                      transform: `scale(${zoomLevel})`,
                      backgroundColor: "transparent", // Ensure transparent background for capture
                    }}
                  >
                    {/* Base Pick Image */}
                    <div
                      className="absolute inset-0"
                      style={{
                        backgroundImage: `url(${basePickImageUrl})`,
                        backgroundSize: selectedMaterial === "celluloid" ? currentPickSizeStyle : "contain",
                        backgroundRepeat: "no-repeat",
                        backgroundPosition: "center",
                      }}
                    />

                    {/* Custom Image Overlays (Only for Celluloid) */}
                    {selectedMaterial === "celluloid" &&
                      uploadedImages.map((img) => (
                        <div
                          key={img.id}
                          className="absolute inset-0"
                          style={{
                            backgroundImage: `url(${img.url})`,
                            backgroundSize: currentPickSizeStyle,
                            backgroundRepeat: "no-repeat",
                            backgroundPosition: "center",
                            mixBlendMode: "source-atop",
                            maskImage: `url("${maskImageUrl}")`,
                            maskSize: currentPickSizeStyle,
                            maskRepeat: "no-repeat",
                            maskPosition: "center",
                            WebkitMaskImage: `url("${maskImageUrl}")`,
                            WebkitMaskSize: currentPickSizeStyle,
                            WebkitMaskRepeat: "no-repeat",
                            WebkitMaskPosition: "center",
                            transform: `translate(${imageOffsetX}%, ${imageOffsetY}%) scale(${imageScale}) rotate(${imageRotation}deg)`,
                            transformOrigin: "center center",
                          }}
                        />
                      ))}

                    {/* Explicit border for white celluloid picks */}
                    {selectedMaterial === "#FFFFFF" && (
                      <div
                        className="absolute inset-0"
                        style={{
                          border: "3px solid rgba(0, 0, 0, 0.6)",
                          maskImage: `url("${maskImageUrl}")`,
                          maskSize: currentPickSizeStyle,
                          maskRepeat: "no-repeat",
                          maskPosition: "center",
                          WebkitMaskImage: `url("${maskImageUrl}")`,
                          WebkitMaskSize: currentPickSizeStyle,
                          WebkitMaskRepeat: "no-repeat",
                          WebkitMaskPosition: "center",
                        }}
                      />
                    )}

                    {/* Custom Text Overlay (for Celluloid) */}
                    {selectedMaterial === "celluloid" && customText && (
                      <div
                        className="absolute inset-0 flex items-center justify-center text-center pointer-events-none p-8" // Increased padding to p-8
                        style={{
                          color: textColor,
                          fontSize: fontSize,
                          fontFamily: fontFamily,
                          textShadow: "1px 1px 2px rgba(0,0,0,0.7)",
                          zIndex: 10,
                          wordBreak: "break-word", // Ensures long words break if needed
                          overflowWrap: "break-word", // Modern equivalent for better compatibility
                          whiteSpace: "pre-wrap", // Preserves manual newlines and wraps automatically
                          transform: `translate(${textOffsetX}%, ${textOffsetY}%) scale(${textScale})`,
                          maskImage: `url("${maskImageUrl}")`,
                          maskSize: currentPickSizeStyle,
                          maskRepeat: "no-repeat",
                          maskPosition: "center",
                          WebkitMaskImage: `url("${maskImageUrl}")`,
                          WebkitMaskSize: currentPickSizeStyle,
                          WebkitMaskRepeat: "no-repeat",
                          WebkitMaskPosition: "center",
                        }}
                      >
                        {customText}
                      </div>
                    )}

                    {/* Engraving Text Overlay (for Metal/Wood) */}
                    {(selectedMaterial === "metal" || selectedMaterial === "wood") &&
                      isEngravingActive &&
                      engravingText && (
                        <div
                          className="absolute inset-0 flex items-center justify-center text-center pointer-events-none p-8" // Increased padding to p-8
                          style={{
                            color: engravingTextColor, // Fixed black color for engraving
                            fontSize: "20px", // Fixed size for engraving
                            fontFamily: "sans-serif", // Fixed font for engraving
                            textShadow: "0.5px 0.5px 1px rgba(0,0,0,0.5)",
                            zIndex: 11,
                            wordBreak: "break-word", // Ensures long words break if needed
                            overflowWrap: "break-word", // Modern equivalent for better compatibility
                            whiteSpace: "pre-wrap", // Preserves manual newlines and wraps automatically
                            transform: `scale(${engravingTextScale})`, // Apply engraving text scale
                            // Added filter and opacity for better visibility
                            filter: "brightness(0.2)", // Make it darker
                            opacity: 0.9, // Slightly less transparent
                            maskImage: `url("${maskImageUrl}")`,
                            maskSize: "contain",
                            maskRepeat: "no-repeat",
                            maskPosition: "center",
                            WebkitMaskImage: `url("${maskImageUrl}")`,
                            WebkitMaskSize: "contain",
                            WebkitMaskRepeat: "no-repeat",
                            WebkitMaskPosition: "center",
                          }}
                        >
                          {engravingText}
                        </div>
                      )}

                    {/* Engraving Image Overlay (for Metal/Wood) */}
                    {(selectedMaterial === "metal" || selectedMaterial === "wood") &&
                      isEngravingActive &&
                      uploadedEngravingImage && (
                        <div
                          className="absolute inset-0 flex items-center justify-center pointer-events-none"
                          style={{
                            backgroundImage: `url(${uploadedEngravingImage.url})`,
                            backgroundSize: "contain",
                            backgroundRepeat: "no-repeat",
                            backgroundPosition: "center",
                            filter:
                              selectedMaterial === "wood"
                                ? "brightness(0.5)"
                                : "brightness(0.8)" /* Simulate engraving color */,
                            mixBlendMode: "multiply", // Blend with the pick material
                            opacity: 0.7, // Slight transparency
                            zIndex: 12,
                            transform: `scale(${engravingImageScale})`, // Apply engraving image scale
                            maskImage: `url("${maskImageUrl}")`,
                            maskSize: "contain",
                            maskRepeat: "no-repeat",
                            maskPosition: "center",
                            WebkitMaskImage: `url("${maskImageUrl}")`,
                            WebkitMaskSize: "contain",
                            WebkitMaskRepeat: "no-repeat",
                            WebkitMaskPosition: "center",
                          }}
                        />
                      )}
                  </div>
                  {/* Overall Pick Zoom Controls */}
                  <div className="absolute bottom-2 right-2 flex gap-1 sm:gap-2 z-20">
                    <Button
                      variant="outline"
                      className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 bg-transparent"
                      onClick={handleZoomOut}
                      aria-label="Zoom Out"
                    >
                      <Minus className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                    </Button>
                    <Button
                      variant="outline"
                      className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 bg-transparent"
                      onClick={handleZoomIn}
                      aria-label="Zoom In"
                    >
                      <Plus className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                    </Button>
                    <Button
                      variant="outline"
                      className="h-8 w-8 sm:h-10 sm:w-10 md:h-12 md:w-12 bg-transparent"
                      onClick={handleResetZoom}
                      aria-label="Reset Zoom"
                    >
                      <RefreshCcw className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
                    </Button>
                  </div>
                </Card>
              </div>
            </div>
          </div>

          {/* Column 2: Customization Controls - takes remaining width, scrollable */}
          <div className="flex-1 overflow-y-auto space-y-6 h-full">
            {/* Pricing and Delivery Information */}
            <Card className="shadow-lg">
              <CardHeader>
                <h2 className="text-xl font-bold">Pricing & Delivery</h2>
              </CardHeader>
              <CardContent className="space-y-4 text-muted-foreground">
                <p className="text-lg font-semibold">Price: €{basePickPrice.toFixed(2)} per pick</p>
                <p className="text-lg font-semibold">Bundle Offer: 3 for €7.99</p>
                <p className="text-lg font-semibold">Delivery:</p>
                <ul className="list-disc list-inside ml-4 space-y-1">
                  <li>Ships worldwide.</li>
                  <li>Production time: approximately 1–2 business days.</li>
                </ul>
              </CardContent>
            </Card>

            <ProductCustomizer
              onColorChange={setPickColor}
              onImageUpload={handleImageUpload}
              onBackSideToggle={setIsBackSideSelected}
              onTextChange={setCustomText}
              onTextColorChange={setTextColor}
              onFontSizeChange={setFontSize}
              onFontFamilyChange={setFontFamily}
              onTextOffsetXChange={setTextOffsetX}
              onTextOffsetYChange={setTextOffsetY}
              onResetTextTransformations={handleResetTextTransformations}
              onClearText={handleClearText}
              onThicknessChange={setPickThickness}
              onEngravingEnableToggle={(checked) => {
                // Allow toggling only if material is metal or wood
                if (selectedMaterial === "metal" || selectedMaterial === "wood") {
                  setIsEngravingEnabled(checked)
                }
              }}
              onEngravingTextChange={setEngravingText}
              onEngravingImageUpload={handleEngravingImageUpload}
              onRemoveEngravingImage={handleRemoveEngravingImage}
              onEngravingImageScaleChange={setEngravingImageScale}
              onResetEngravingImageTransformations={handleResetEngravingImageTransformations}
              onEngravingTextScaleChange={setEngravingTextScale} // Pass new handler
              onResetEngravingTextTransformations={handleResetEngravingTextTransformations} // Pass new handler
              currentPrice={currentPrice}
              onAddToCart={handleAddToCart}
              selectedColor={pickColor}
              customText={customText}
              textColor={textColor}
              fontSize={fontSize}
              fontFamily={fontFamily}
              isBackSideSelected={isBackSideSelected}
              textOffsetX={textOffsetX}
              textOffsetY={textOffsetY}
              uploadedImageUrl={uploadedImages.length > 0 ? uploadedImages[0].url : null}
              uploadedEngravingImageUrl={uploadedEngravingImage?.url || null}
              selectedThickness={pickThickness}
              isEngravingEnabled={isEngravingEnabled}
              engravingText={engravingText}
              imageScale={imageScale}
              onImageScaleChange={setImageScale}
              imageRotation={imageRotation}
              onImageRotationChange={setImageRotation}
              imageOffsetX={imageOffsetX}
              onImageOffsetXChange={setImageOffsetX}
              imageOffsetY={imageOffsetY}
              onResetImageTransformations={handleResetImageTransformations}
              textScale={textScale}
              onTextScaleChange={setTextScale}
              selectedMaterial={selectedMaterial}
              onMaterialChange={setSelectedMaterial}
              engravingImageScale={engravingImageScale}
              engravingTextScale={engravingTextScale} // Pass new state
            />
            {uploadedImages.length > 0 && (
              <Button variant="outline" onClick={handleRemoveAllImages} className="w-full bg-transparent py-3 px-4">
                Remove All Images
              </Button>
            )}
            {customText || (isEngravingActive && (engravingText || uploadedEngravingImage)) ? (
              <Button
                variant="outline"
                onClick={handleRemoveAllTexts}
                className="w-full bg-transparent text-red-500 hover:text-red-600 py-3 px-4"
              >
                Remove All Texts & Engravings
              </Button>
            ) : null}
          </div>
        </div>

        {/* Save/Load Designs Section - Moved outside the main flex container */}
        <Card className="mt-6 shadow-lg container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <CardHeader>
            <h2 className="text-xl font-bold">Save/Load Designs</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-yellow-100 border-l-4 border-yellow-500 text-yellow-700 p-4 mb-4" role="alert">
              <p className="font-bold">Important Note:</p>
              <p className="text-sm">
                Due to browser security limitations, **uploaded image files cannot be permanently saved in your
                browser's local storage**. If you save a design with an uploaded image and then refresh the page or
                close your browser, you will need to re-upload the image when loading that design. All other
                customization settings (color, text, transformations) will persist.
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="design-name">Design Name</Label>
              <Input
                id="design-name"
                placeholder="Enter a name for your design"
                value={designName}
                onChange={(e) => setDesignName(e.target.value)}
                className="py-3 px-4"
              />
              <Button onClick={handleSaveDesign} className="w-full py-3 px-4">
                Save Current Design
              </Button>
            </div>

            <div className="space-y-2">
              <Label htmlFor="load-design">Load Saved Design</Label>
              <Select value={selectedDesignId || ""} onValueChange={setSelectedDesignId}>
                <SelectTrigger id="load-design" className="py-3 px-4">
                  <SelectValue placeholder="Select a saved design" />
                </SelectTrigger>
                <SelectContent>
                  {savedDesigns.length === 0 && (
                    <SelectItem value="no-designs" disabled>
                      No saved designs
                    </SelectItem>
                  )}
                  {savedDesigns.map((design) => (
                    <SelectItem key={design.id} value={design.id}>
                      {design.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="flex gap-2 flex-col sm:flex-row">
                <Button onClick={handleLoadDesign} disabled={!selectedDesignId} className="flex-1 py-3 px-4">
                  Load Selected
                </Button>
                <Button
                  onClick={handleDeleteDesign}
                  disabled={!selectedDesignId}
                  variant="destructive"
                  className="flex-1 py-3 px-4"
                >
                  Delete Selected
                </Button>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button
              onClick={handleDownloadDesign}
              className="w-full bg-green-500 hover:bg-green-600 text-white py-3 px-4"
            >
              <Download className="w-4 h-4 mr-2" />
              Download Design as Image
            </Button>
          </CardFooter>
        </Card>

        {/* Customization Process Section (already outside the grid, keeping as is) */}
        <section className="mt-16 relative overflow-hidden rounded-lg shadow-lg">
          <div className="absolute inset-0 flex">
            {/* Blue background */}
            <div className="w-1/2 bg-[#1A3A5B]" />
            {/* Yellow background */}
            <div className="w-1/2 bg-[#FACC15]" />
          </div>
          {/* Diagonal overlay for visual effect */}
          <div
            className="absolute inset-0"
            style={{
              background: "linear-gradient(to bottom right, transparent 50%, #FACC15 50%)",
              clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
              transform: "skewX(-15deg)",
              transformOrigin: "top left",
              width: "100%",
              height: "100%",
              zIndex: 1,
            }}
          />
          <div className="relative z-10 grid md:grid-cols-2 gap-8 p-8 lg:p-12 items-center">
            {/* Left Content */}
            <div className="space-y-8 text-white">
              <div className="bg-[#1A3A5B] p-6 rounded-lg shadow-md max-w-md">
                <h2 className="text-3xl font-bold leading-tight">
                  When customizing a pick, the only limit is our imagination
                </h2>
              </div>
              <div className="bg-[#1A3A5B] p-6 rounded-lg shadow-md max-w-md">
                <h3 className="text-2xl font-bold mb-4">The process</h3>
                <ul className="list-none space-y-3">
                  <li className="flex items-start gap-2">
                    <span className="text-primary">■</span>
                    <p>The project is received from the customer</p>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">■</span>
                    <p>The image is vectorized for maximum clarity</p>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">■</span>
                    <p>The project is then printed on the pick</p>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-primary">■</span>
                    <p>The order is shipped to the customer</p>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Content (Image and Email) */}
            <div className="flex flex-col items-center justify-center space-y-8">
              <div className="relative w-full max-w-lg aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
                <Image
                  src={processImageSrc || "/placeholder.svg"}
                  alt="Customization Process"
                  fill
                  className="object-cover"
                  quality={100}
                />
              </div>
              <div className="flex items-center gap-3 text-white bg-[#1A3A5B] p-4 rounded-lg shadow-md">
                <Mail className="w-6 h-6 text-primary" />
                <a href="mailto:harpick.romania@gmail.com" className="text-lg font-medium hover:underline">
                  harpick.romania@gmail.com
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
