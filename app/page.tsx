"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ChevronDown, Sparkles, Heart, ShoppingBag, Eye, ArrowRight } from "lucide-react"
import Image from "next/image"

export default function FashionPage() {
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10"
          style={{ transform: `translateY(${scrollY * 0.5}px)` }}
        />

        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,var(--primary)_1px,transparent_1px)] bg-[length:50px_50px]" />
        </div>

        <div className="relative z-10 text-center space-y-12 px-4 max-w-6xl mx-auto">
          <div className="float-animation">
            <div className="mb-8">
              <h1 className="font-serif text-8xl md:text-9xl font-bold shimmer-text text-shadow-luxury tracking-wider">
                ATELIER
              </h1>
              <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mt-4" />
              <p className="font-sans text-sm md:text-base tracking-[0.3em] text-muted-foreground mt-4 uppercase">
                Haute Couture Collection
              </p>
            </div>
          </div>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto text-pretty font-light leading-relaxed">
            Discover timeless elegance and contemporary sophistication in our curated fashion collection
          </p>

          <div className="flex flex-wrap gap-6 justify-center">
            <Button
              size="lg"
              className="luxury-border bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-medium tracking-wide"
              onClick={() => scrollToSection("collections")}
            >
              <Eye className="mr-2 h-5 w-5" />
              Explore Collections
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground bg-transparent px-8 py-4 text-lg font-medium tracking-wide"
              onClick={() => scrollToSection("lookbook")}
            >
              <Heart className="mr-2 h-5 w-5" />
              View Lookbook
            </Button>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="h-8 w-8 text-primary" />
        </div>
      </section>

      <section id="collections" className="py-20 px-4 bg-secondary/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-accent text-accent-foreground font-medium tracking-wide">Featured</Badge>
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Signature Collections
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty font-light">
              Explore our carefully curated seasonal collections that define contemporary luxury
            </p>
          </div>

          <div className="horizontal-scroll overflow-x-auto pb-6">
            <div className="flex gap-8 w-max">
              {[
                {
                  title: "Autumn Elegance",
                  items: "24 pieces",
                  image: "/elegant-autumn-fashion-model-in-brown-coat.jpg",
                },
                { title: "Evening Luxe", items: "18 pieces", image: "/elegant-evening-dress-fashion-photography.jpg" },
                { title: "Urban Chic", items: "32 pieces", image: "/luxury-casual-fashion-brown-leather-jacket.jpg" },
                {
                  title: "Timeless Classics",
                  items: "28 pieces",
                  image: "/luxury-fashion-accessories-brown-leather-bag.jpg",
                },
                {
                  title: "Modern Heritage",
                  items: "22 pieces",
                  image: "/luxury-brown-leather-shoes-fashion-photography.jpg",
                },
              ].map((collection, index) => (
                <Card
                  key={index}
                  className="w-80 h-96 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-card border-border luxury-border scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative h-64 overflow-hidden">
                    <Image
                      src={collection.image || "/placeholder.svg"}
                      alt={collection.title}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <Badge className="bg-white/20 text-white border-white/30 mb-2">{collection.items}</Badge>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-2xl font-bold text-card-foreground mb-2">{collection.title}</h3>
                    <Button variant="ghost" className="p-0 h-auto text-accent hover:text-accent/80 font-medium">
                      View Collection <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="lookbook" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-primary text-primary-foreground font-medium tracking-wide">Lookbook</Badge>
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Fashion Gallery
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {[
              "/fashion-model-in-brown-winter-coat-elegant-pose.jpg",
              "/luxury-fashion-photography-brown-leather-accessori.jpg",
              "/elegant-fashion-model-in-cream-colored-dress.jpg",
              "/luxury-fashion-accessories-brown-leather-bag.jpg",
              "/luxury-brown-leather-shoes-fashion-photography.jpg",
              "/elegant-evening-dress-fashion-photography.jpg",
              "/luxury-casual-fashion-brown-leather-jacket.jpg",
              "/elegant-autumn-fashion-model-in-brown-coat.jpg",
            ].map((image, i) => (
              <div
                key={i}
                className="aspect-[4/5] rounded-2xl overflow-hidden hover:scale-105 transition-all duration-500 luxury-border fade-in-up"
                style={{
                  animationDelay: `${i * 0.1}s`,
                  transform: `translateY(${Math.sin((scrollY + i * 100) * 0.01) * 5}px)`,
                }}
              >
                <Image
                  src={image || "/placeholder.svg"}
                  alt={`Fashion piece ${i + 1}`}
                  fill
                  className="object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-secondary text-secondary-foreground font-medium tracking-wide">Featured</Badge>
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6 text-balance">
              Must-Have Pieces
            </h2>
          </div>

          <div className="horizontal-scroll overflow-x-auto pb-6">
            <div className="flex gap-6 w-max">
              {[
                { name: "Cashmere Coat", price: "$1,299", image: "/elegant-autumn-fashion-model-in-brown-coat.jpg" },
                { name: "Silk Evening Dress", price: "$899", image: "/elegant-evening-dress-fashion-photography.jpg" },
                { name: "Leather Jacket", price: "$749", image: "/luxury-casual-fashion-brown-leather-jacket.jpg" },
                { name: "Designer Handbag", price: "$599", image: "/luxury-fashion-accessories-brown-leather-bag.jpg" },
                { name: "Oxford Shoes", price: "$449", image: "/luxury-brown-leather-shoes-fashion-photography.jpg" },
                { name: "Wool Blazer", price: "$679", image: "/fashion-model-in-brown-winter-coat-elegant-pose.jpg" },
              ].map((product, index) => (
                <Card
                  key={index}
                  className="w-72 overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 bg-card border-border"
                >
                  <div className="relative h-80 overflow-hidden">
                    <Image
                      src={product.image || "/placeholder.svg"}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-500 hover:scale-110"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-bold text-card-foreground mb-2">{product.name}</h3>
                    <p className="text-2xl font-bold text-accent mb-4">{product.price}</p>
                    <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium">
                      <ShoppingBag className="mr-2 h-4 w-4" />
                      Add to Cart
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div
            className="relative"
            style={{
              transform: `scale(${1 + Math.min(0.1, scrollY * 0.0001)})`,
              opacity: Math.min(1, Math.max(0, (scrollY - 1200) / 300)),
            }}
          >
            <h2 className="font-serif text-6xl md:text-8xl font-bold mb-8 text-balance">
              <span className="shimmer-text text-shadow-luxury">Fashion Forward</span>
            </h2>
            <p className="text-2xl text-muted-foreground mb-12 text-pretty font-light">
              Where timeless elegance meets contemporary innovation
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
              {["Elegant", "Timeless", "Luxurious", "Sophisticated"].map((word, index) => (
                <div
                  key={word}
                  className="p-8 rounded-2xl bg-gradient-to-br from-card to-secondary/20 border border-border hover:shadow-lg transition-all duration-300 luxury-border"
                  style={{
                    transform: `rotate(${Math.sin((scrollY + index * 200) * 0.01) * 2}deg)`,
                    animationDelay: `${index * 0.2}s`,
                  }}
                >
                  <span className="font-serif text-lg font-semibold text-card-foreground tracking-wide">{word}</span>
                </div>
              ))}
            </div>

            <Button
              size="lg"
              className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white px-12 py-4 text-lg font-medium tracking-wide luxury-border"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            >
              <Sparkles className="mr-2 h-6 w-6" />
              Back to Top
            </Button>
          </div>
        </div>
      </section>

      <footer className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto text-center">
          <h3 className="font-serif text-3xl font-bold mb-4 shimmer-text">ATELIER</h3>
          <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mb-6" />
          <p className="text-lg font-light tracking-wide">Crafted with passion for fashion excellence</p>
        </div>
      </footer>
    </div>
  )
}
