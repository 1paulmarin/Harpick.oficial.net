"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { guitarPicks } from "@/lib/data"
import { formatCurrency } from "@/lib/utils"
import Image from "next/image"
import { useCart } from "@/components/cart-context"
import { toast } from "sonner"

export default function GuitarPicksPage() {
  const { addItem } = useCart()

  const handleAddToCart = (product: (typeof guitarPicks)[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1,
      image: product.image,
    })
    toast.success(`${product.name} added to cart!`)
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center mb-10">Shop Our Guitar Picks</h1>
        <p className="text-xl text-muted-foreground text-center max-w-2xl mx-auto mb-12">
          Explore our collection of high-quality, ready-to-play guitar picks. Perfect for every style and player.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {guitarPicks.map((product) => (
            <Card key={product.id} className="flex flex-col shadow-lg hover:shadow-xl transition-shadow duration-300">
              <CardHeader className="p-0">
                <div className="relative w-full h-60 overflow-hidden rounded-t-lg">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.name}
                    fill
                    className="object-contain" // Changed from object-cover to object-contain
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6 flex-grow">
                <CardTitle className="text-xl font-semibold mb-2">{product.name}</CardTitle>
                <p className="text-muted-foreground text-sm line-clamp-3">{product.description}</p>
                <p className="text-2xl font-bold text-primary mt-4">{formatCurrency(product.price)}</p>
              </CardContent>
              <CardFooter className="p-6 pt-0">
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
