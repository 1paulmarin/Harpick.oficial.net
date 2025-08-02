"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Music, Heart, Target, Mail, Instagram, Facebook, PackageX } from "lucide-react" // Added PackageX
import Image from "next/image"

export default function AboutContactPage() {
  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Hero Section */}
        <div className="text-center space-y-6 mb-16">
          <h1 className="text-5xl font-bold tracking-tight">Crafted for Musicians, Fueled by Imagination</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Born out of a love for unique picks and the joy of collecting them, the idea of creating and giving birth to
            imagination was born. Harpick was founded to turn that passion into custom, one-of-a-kind picks that speak
            to each player's personality and sound.
          </p>
        </div>

        {/* Content Sections */}
        <div className="space-y-16">
          {/* About Us Section */}
          <section className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Music className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-3xl font-bold">About Us</h2>
            </div>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  At Harpick, we believe that every musician deserves a guitar pick that's as unique as their sound.
                  What started as a personal collection of interesting picks has evolved into a mission to create
                  custom, high-quality guitar picks that reflect the individuality of each player. We combine
                  traditional craftsmanship with modern 3D printing technology to bring your musical vision to life.
                </p>
              </CardContent>
            </Card>
          </section>

          <Separator className="my-12" />

          {/* New Section with the Image */}
          <section className="space-y-8 text-center">
            <h2 className="text-3xl font-bold">First Time in Romania</h2>
            <div className="relative w-full max-w-2xl mx-auto h-[300px] overflow-hidden rounded-lg shadow-lg">
              <Image
                src="/pagina about first time in romania.png"
                alt="First time in Romania - Personalizing guitar picks"
                fill
                className="object-contain object-center"
                quality={100}
              />
            </div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We're proud to be pioneers in personalizing guitar picks in Romania, turning your imagination into
              reality.
            </p>
          </section>

          <Separator className="my-12" />

          {/* Our Story Section */}
          <section className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Heart className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-3xl font-bold">Our Story</h2>
            </div>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-8">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  The journey began with a simple fascination: collecting unique guitar picks from around the world.
                  Each pick told a story, had its own character, and influenced the music in subtle but meaningful ways.
                  This passion for collecting evolved into a deeper appreciation for the craftsmanship and artistry that
                  goes into creating the perfect pick.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Recognizing that many musicians shared this same desire for something truly personal, we decided to
                  bridge the gap between mass-produced picks and custom artistry. Today, Harpick stands as a testament
                  to the belief that the smallest details can make the biggest difference in your musical expression.
                </p>
              </CardContent>
            </Card>
          </section>

          <Separator className="my-12" />

          {/* Our Mission Section */}
          <section className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-3xl font-bold">Our Mission</h2>
            </div>

            <Card className="border-0 shadow-lg bg-primary/5">
              <CardContent className="p-8">
                <p className="text-xl font-medium text-center leading-relaxed">
                  &quot;We&apos;re here to give every musician the chance to hold something truly personal — a pick
                  designed by you, for you.&quot;
                </p>
              </CardContent>
            </Card>
          </section>

          {/* Values Grid */}
          <section className="grid md:grid-cols-3 gap-8 mt-16">
            <Card className="text-center border-0 shadow-md">
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl">🎨</span>
                </div>
                <h3 className="text-xl font-semibold">Creativity</h3>
                <p className="text-muted-foreground">
                  Every design is an opportunity to express your unique musical identity
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-md">
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl">⚡</span>
                </div>
                <h3 className="text-xl font-semibold">Quality</h3>
                <p className="text-muted-foreground">Premium materials and precision crafting for picks that perform</p>
              </CardContent>
            </Card>

            <Card className="text-center border-0 shadow-md">
              <CardContent className="p-6 space-y-4">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl">🤝</span>
                </div>
                <h3 className="text-xl font-semibold">Community</h3>
                <p className="text-muted-foreground">Supporting musicians in their journey of self-expression</p>
              </CardContent>
            </Card>
          </section>

          <Separator className="my-12" />

          {/* Return Policy Section */}
          <section className="space-y-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                <PackageX className="w-6 h-6 text-primary" />
              </div>
              <h2 className="text-3xl font-bold">Return Policy</h2>
            </div>

            <Card className="border-0 shadow-lg">
              <CardContent className="p-8 text-lg text-muted-foreground leading-relaxed">
                <p className="mb-4">
                  We accept returns within 14 days of delivery. Items must be unused and in original condition. Custom
                  products are non-returnable.
                </p>
                <p>
                  For questions, contact us at{" "}
                  <a href="mailto:harpick.romania@gmail.com" className="text-primary hover:underline">
                    harpick.romania@gmail.com
                  </a>
                  .
                </p>
              </CardContent>
            </Card>
          </section>

          <Separator className="my-12" />

          {/* Contact Information Section */}
          <section className="space-y-8">
            <div className="text-center space-y-6 mb-8">
              <h2 className="text-3xl font-bold tracking-tight">Get in Touch!</h2>
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                We’d love to hear from you! Whether you have a question, feedback, or just want to say hello, feel free
                to reach out via email or our social media channels. We’ll get back to you as soon as possible.
              </p>
            </div>
            <Card className="border-0 shadow-lg">
              <CardContent className="p-8 space-y-6">
                {/* Email */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Email</h3>
                    <a href="mailto:harpick.romania@gmail.com" className="text-primary hover:underline text-lg">
                      harpick.romania@gmail.com
                    </a>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Instagram className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Instagram</h3>
                    <a
                      href="https://instagram.com/harpick.romania"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline text-lg"
                    >
                      @harpick.romania
                    </a>
                  </div>
                </div>

                {/* Facebook */}
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Facebook className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Facebook</h3>
                    <a
                      href="https://facebook.com/harpicksrl"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline text-lg"
                    >
                      Harpick SRL
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </section>
        </div>
      </div>
    </div>
  )
}
