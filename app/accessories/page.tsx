"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { accessories, framePrice } from "@/lib/data"
import { formatCurrency } from "@/lib/utils"
import Image from "next/image"
import { useCart } from "@/components/cart-context"
import { toast } from "sonner"
import { useState } from "react"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export default function AccessoriesPage() {
  const { addItem } = useCart()
  const [selectedFrames, setSelectedFrames] = useState<Record<string, boolean>>({})

  const handleFrameToggle = (productId: string, checked: boolean) => {
    setSelectedFrames((prev) => ({
      ...prev,
      [productId]: checked,
    }))
  }

  const handleAddToCart = (product: (typeof accessories)[0]) => {
    const hasFrame = selectedFrames[product.id] || false
    const itemPrice = product.price + (hasFrame ? framePrice : 0)
    const itemName = hasFrame ? `${product.name} with Frame` : product.name

    addItem({
      id: hasFrame ? `${product.id}-with-frame` : product.id,
      name: itemName,
      price: itemPrice,
      quantity: 1,
      image: product.image,
      customization: hasFrame
        ? {
            color: "N/A",
            material: "N/A",
            customText: "N/A",
            backSide: "N/A",
            customImage: "N/A",
            textColor: "N/A",
            fontSize: "N/A",
            fontFamily: "N/A",
          }
        : undefined, // Minimal customization for accessories
    })
    toast.success(`${itemName} added to cart!`)
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-10">Guitar Pick Accessories</h1>
        <p className="text-xl text-muted-foreground text-center max-w-2xl mx-auto mb-12">
          Enhance your collection with our premium display cases and other essential accessories.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {accessories.map((product) => (
            <Card key={product.id} className="flex flex-col shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="p-0">
                <div className="relative w-full h-60 overflow-hidden rounded-t-lg">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-contain" // Changed from object-cover
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6 flex-grow">
                <CardTitle className="text-xl font-semibold mb-2">{product.name}</CardTitle>
                <p className="text-muted-foreground text-sm line-clamp-3">{product.description}</p>
                <p className="text-2xl font-bold text-primary mt-4">
                  {formatCurrency(product.price + (selectedFrames[product.id] ? framePrice : 0))}
                </p>
                {product.hasFrameOption && (
                  <div className="flex items-center space-x-2 mt-4">
                    <Checkbox
                      id={`frame-${product.id}`}
                      checked={selectedFrames[product.id] || false}
                      onCheckedChange={(checked) => handleFrameToggle(product.id, checked as boolean)}
                    />
                    <Label htmlFor={`frame-${product.id}`} className="text-sm font-medium leading-none">
                      Add Frame (+{formatCurrency(framePrice)})
                    </Label>
                  </div>
                )}
              </CardContent>
              <CardFooter className="p-6 pt-0 flex flex-col items-center w-full">
                <Button
                  onClick={() => handleAddToCart(product)}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Add to Cart
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
