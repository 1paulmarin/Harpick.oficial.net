"use client"

import { useCart } from "@/components/cart-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { formatCurrency } from "@/lib/utils"
import Image from "next/image"
import Link from "next/link"
import { MinusCircle, PlusCircle, Trash2 } from "lucide-react"
import { toast } from "sonner"

export default function CartPage() {
  const { items, total, removeItem, updateQuantity, clearCart } = useCart()

  const handleUpdateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) {
      toast.error("Quantity cannot be less than 1. Use remove button to delete item.")
      return
    }
    updateQuantity(id, newQuantity)
  }

  const handleRemoveItem = (id: string, name: string) => {
    removeItem(id)
    toast.info(`${name} removed from cart.`)
  }

  const handleClearCart = () => {
    clearCart()
    toast.success("Your cart has been cleared.")
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <h1 className="text-4xl font-bold text-center mb-10">Your Shopping Cart</h1>

        {items.length === 0 ? (
          <Card className="text-center p-8 shadow-lg">
            <CardContent className="space-y-4">
              <p className="text-xl text-muted-foreground">Your cart is empty.</p>
              <Link href="/guitar-picks">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Start Shopping
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              {items.map((item) => (
                <Card key={item.id} className="flex items-center p-4 shadow-md">
                  <div className="relative w-24 h-24 mr-4 flex-shrink-0">
                    <Image
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      fill
                      className="object-contain rounded-md"
                    />
                  </div>
                  <div className="flex-grow">
                    <h2 className="text-lg font-semibold">{item.name}</h2>
                    <p className="text-muted-foreground text-sm">
                      {item.customization?.color && `Color: ${item.customization.color}`}
                      {item.customization?.customText && ` | Text: "${item.customization.customText}"`}
                      {item.customization?.customImage && ` | Image: ${item.customization.customImage}`}
                      {item.customization?.backSide && ` | Back: ${item.customization.backSide}`}
                    </p>
                    <p className="text-lg font-bold mt-1">{formatCurrency(item.price)}</p>
                  </div>
                  <div className="flex items-center space-x-2 ml-4">
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleUpdateQuantity(item.id, item.quantity - 1)}
                      disabled={item.quantity <= 1}
                    >
                      <MinusCircle className="w-4 h-4" />
                    </Button>
                    <Input
                      type="number"
                      value={item.quantity}
                      onChange={(e) => handleUpdateQuantity(item.id, Number(e.target.value))}
                      className="w-16 text-center"
                      min="1"
                    />
                    <Button
                      variant="outline"
                      size="icon"
                      onClick={() => handleUpdateQuantity(item.id, item.quantity + 1)}
                    >
                      <PlusCircle className="w-4 h-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(item.id, item.name)}>
                      <Trash2 className="w-5 h-5 text-red-500" />
                    </Button>
                  </div>
                </Card>
              ))}
              <div className="flex justify-end">
                <Button
                  variant="outline"
                  onClick={handleClearCart}
                  className="text-red-500 hover:text-red-600 bg-transparent"
                >
                  Clear Cart
                </Button>
              </div>
            </div>

            <Card className="md:col-span-1 h-fit shadow-lg">
              <CardHeader>
                <CardTitle className="text-2xl">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-lg">
                  <span>Subtotal ({items.length} items)</span>
                  <span>{formatCurrency(total)}</span>
                </div>
                <div className="flex justify-between text-lg">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span> {/* Updated shipping info */}
                </div>
                <Separator />
                <div className="flex justify-between text-xl font-bold">
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Link href="/checkout" className="w-full">
                  <Button size="lg" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                    Proceed to Checkout
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          </div>
        )}

        {/* Shipping Info Text */}
        <div className="mt-12 p-6 bg-muted/20 rounded-lg shadow-inner text-muted-foreground">
          <h2 className="text-xl font-bold mb-4 text-foreground">📦 Shipping Info</h2>
          <ul className="list-disc list-inside space-y-2">
            <li>Free shipping in Romania 🇷🇴</li>
            <li>€5 to Europe, free over €30</li>
            <li>€9 worldwide, free over €35</li>
            <li>All orders ship tracked</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
