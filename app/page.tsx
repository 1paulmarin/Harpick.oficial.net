import { Button } from "@/components/ui/button"
import Image from "next/image"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen">
      <section className="relative w-full h-[calc(100vh-64px)] flex items-center justify-center bg-gradient-to-r from-yellow-50 to-yellow-100 text-gray-800 overflow-hidden">
        <div className="relative z-10 text-center space-y-6 px-4">
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl drop-shadow-lg">
            Turn Your Imagination into Reality
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed drop-shadow-md">
            Craft your unique guitar pick. Design, play, inspire.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/customize-your-pick">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-lg px-8 py-3 shadow-lg transition-all duration-300 ease-in-out hover:scale-105"
              >
                Customize Your Pick
              </Button>
            </Link>
            <Link href="/guitar-picks">
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground text-lg px-8 py-3 shadow-lg bg-transparent transition-all duration-300 ease-in-out hover:scale-105"
              >
                Shop Premade Picks
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-background text-foreground">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-12">Why Choose Harpick?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center space-y-4">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-palette text-primary"
                >
                  <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
                  <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
                  <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
                  <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.648 0-.49-.172-.93-.456-1.228-.273-.283-.582-.514-.902-.732C11.13 16.567 11 15.84 11 15s.13-1.567.39-2.28c.26-.713.5-1.42.5-2.22 0-.607-.152-1.157-.445-1.588-.293-.43-.654-.757-1.06-.95Z" />
                  <path d="M12 2C6.5 2 2 6.5 2 12a10 10 0 0 0 4.5 8.32c.926 0 1.648-.746 1.648-1.648 0-.49-.172-.93-.456-1.228-.273-.283-.582-.514-.902-.732C11.13 16.567 11 15.84 11 15s.13-1.567.39-2.28c.26-.713.5-1.42.5-2.22 0-.607-.152-1.157-.445-1.588-.293-.43-.654-.757-1.06-.95Z" />
                  <path d="M2.92 13.89a2.5 2.5 0 0 0-.72 1.81c.07.86.53 1.66 1.24 2.24L4 19l1.26-1.26a6.5 6.5 0 0 0 2.4 1.4l.26.08A10 10 0 0 0 12 22c5.5 0 10-4.5 10-10S17.5 2 12 2" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold">Unleash Creativity</h3>
              <p className="text-muted-foreground">Design your pick with custom images, text, and colors.</p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-gem text-primary"
                >
                  <path d="M6 3h12l4 6-10 13L2 9Z" />
                  <path d="M11 3 8 9l4 13 4-13-3-6" />
                  <path d="M2 9h20" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold">Premium Quality</h3>
              <p className="text-muted-foreground">Durable materials and precise 3D printing for a perfect feel.</p>
            </div>
            <div className="flex flex-col items-center space-y-4">
              <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="48"
                  height="48"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="lucide lucide-truck text-primary"
                >
                  <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                  <path d="M15 18H9" />
                  <path d="M19 18h2a1 1 0 0 0 1-1v-3.61a1 1 0 0 0-.88-.91l-7.05-1.26A2 2 0 0 0 12 7.4V5a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                  <circle cx="7" cy="18" r="2" />
                  <path d="M15 18H9" />
                  <circle cx="17" cy="18" r="2" />
                </svg>
              </div>
              <h3 className="text-2xl font-semibold">Fast Shipping</h3>
              <p className="text-muted-foreground">Quick turnaround times to get your custom picks to you faster.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-yellow-50 text-gray-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-12">Our Products</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Link href="/guitar-picks" className="group">
              <div className="bg-card text-card-foreground rounded-lg shadow-lg overflow-hidden transform transition-transform hover:scale-105">
                <Image
                  src="/10 peneeee.png"
                  alt="Premade Guitar Picks"
                  width={400}
                  height={300}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-2">Premade Guitar Picks</h3>
                  <p className="text-muted-foreground">Explore our collection of high-quality, ready-to-play picks.</p>
                  <Button className="mt-4 bg-primary text-primary-foreground group-hover:bg-primary/90">
                    View Picks
                  </Button>
                </div>
              </div>
            </Link>
            <Link href="/accessories" className="group">
              <div className="bg-card text-card-foreground rounded-lg shadow-lg overflow-hidden transform transition-transform hover:scale-105">
                <Image
                  src="/transparent_simplu-removebg-preview.png"
                  alt="Accessories"
                  width={400}
                  height={300}
                  className="w-full h-48 object-contain p-8" // Increased padding to p-8
                />
                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-2">Accessories</h3>
                  <p className="text-muted-foreground">Discover display cases and other essentials for your picks.</p>
                  <Button className="mt-4 bg-primary text-primary-foreground group-hover:bg-primary/90">
                    Shop Accessories
                  </Button>
                </div>
              </div>
            </Link>
            <Link href="/customize-your-pick" className="group">
              <div className="bg-card text-card-foreground rounded-lg shadow-lg overflow-hidden transform transition-transform hover:scale-105">
                <Image
                  src="/pana_alba-removebg-preview.png"
                  alt="Customize Your Pick"
                  width={400}
                  height={300}
                  className="w-full h-48 object-contain"
                />
                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-2">Customize Your Pick</h3>
                  <p className="text-muted-foreground">Bring your unique vision to life with our customizer.</p>
                  <Button className="mt-4 bg-primary text-primary-foreground group-hover:bg-primary/90">
                    Start Customizing
                  </Button>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
