import { Link } from "react-router";
import { ArrowRight, Leaf, Truck, Shield, ChevronRight, Info } from "lucide-react";
import { Button } from "../components/ui/button";
import ProductCard from "../components/ProductCard";

export default function Landing() {
  const categories = [
    { name: "Vegetables", icon: "🥬", count: "150+ items" },
    { name: "Fruits", icon: "🍎", count: "80+ items" },
    { name: "Dairy", icon: "🥛", count: "45+ items" },
    { name: "Grains", icon: "🌾", count: "60+ items" },
  ];

  const featuredProducts = [
    {
      id: "1",
      name: "Fresh Organic Tomatoes",
      price: 40,
      unit: "kg",
      rating: 4.8,
      farmer: "Green Valley Farm",
      image: "https://images.unsplash.com/photo-1760727467302-0025e7fe9224?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwdG9tYXRvZXMlMjBiYXNrZXR8ZW58MXx8fHwxNzc0MTUwNjA1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "2",
      name: "Fresh Carrots Bundle",
      price: 35,
      unit: "kg",
      rating: 4.6,
      farmer: "Sunny Acres",
      image: "https://images.unsplash.com/photo-1603462903957-566630607cc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGNhcnJvdHMlMjB2ZWdldGFibGVzfGVufDF8fHx8MTc3NDE5MjE1OXww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "3",
      name: "Green Leafy Vegetables",
      price: 25,
      unit: "kg",
      rating: 4.7,
      farmer: "Fresh Farms Co.",
      image: "https://images.unsplash.com/photo-1654151749030-9e931772e555?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGxlYWZ5JTIwdmVnZXRhYmxlc3xlbnwxfHx8fDE3NzQwODYyNTF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "4",
      name: "Fresh Red Apples",
      price: 120,
      unit: "kg",
      rating: 4.9,
      farmer: "Mountain Orchards",
      image: "https://images.unsplash.com/photo-1757332334757-4ae9658176ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGFwcGxlcyUyMGZydWl0fGVufDF8fHx8MTc3NDA5MTk5MHww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "5",
      name: "Organic Potatoes",
      price: 30,
      unit: "kg",
      rating: 4.5,
      farmer: "Heritage Farms",
      image: "https://images.unsplash.com/photo-1744659751904-3b2e5c095323?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwcG90YXRvZXMlMjBoYXJ2ZXN0fGVufDF8fHx8MTc3NDE5MjE2MHww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "6",
      name: "Fresh Strawberries",
      price: 180,
      unit: "kg",
      rating: 4.9,
      farmer: "Berry Delights Farm",
      image: "https://images.unsplash.com/photo-1710528184650-fc75ae862c13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHN0cmF3YmVycmllcyUyMGJlcnJpZXN8ZW58MXx8fHwxNzc0MDkxOTkxfDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const features = [
    {
      icon: <Leaf className="h-8 w-8 text-primary" />,
      title: "100% Organic",
      description: "All products are certified organic and chemical-free",
    },
    {
      icon: <Truck className="h-8 w-8 text-primary" />,
      title: "Fast Delivery",
      description: "Get fresh produce delivered in 34-48 hours",
    },
    {
      icon: <Shield className="h-8 w-8 text-primary" />,
      title: "Quality Assured",
      description: "Quality checked by our expert team",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Info Banner */}
      <div className="bg-accent text-white">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2 flex-1">
              <Info className="h-5 w-5 flex-shrink-0" />
              <p className="text-sm">
                <span className="font-medium">FarmMarket Platform Demo</span> - 
                Explore all features including Farmer Dashboard, Admin Panel & AI Chatbot
              </p>
            </div>
            <Link to="/guide">
              <Button size="sm" variant="secondary" className="flex-shrink-0">
                View Guide
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/5 to-secondary/10 py-12 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold mb-4 text-foreground">
                Fresh from Farm to Your Doorstep
              </h1>
              <p className="text-lg text-muted-foreground mb-6">
                Discover the finest organic produce from local farmers. Quality,
                freshness, and sustainability in every order.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/products">
                  <Button size="lg" className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
                    Shop Now
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Link to="/farmer-dashboard">
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto border-primary text-primary hover:bg-primary/10"
                  >
                    Become a Seller
                  </Button>
                </Link>
              </div>
            </div>
            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1665315302321-46989ca7829a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBmYXJtJTIwbWFya2V0fGVufDF8fHx8MTc3NDE1NzA4MHww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Fresh vegetables"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold">
              Shop by Category
            </h2>
            <Link to="/products" className="text-primary hover:underline flex items-center">
              View All
              <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((category) => (
              <Link
                key={category.name}
                to="/products"
                className="bg-muted rounded-lg p-6 text-center hover:shadow-lg transition-shadow cursor-pointer"
              >
                <div className="text-5xl mb-3">{category.icon}</div>
                <h3 className="font-medium mb-1">{category.name}</h3>
                <p className="text-sm text-muted-foreground">{category.count}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-semibold">
              Featured Products
            </h2>
            <Link to="/products" className="text-primary hover:underline flex items-center">
              See All
              <ChevronRight className="h-4 w-4 ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-semibold text-center mb-12">
            Why Choose FarmMarket?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  {feature.icon}
                </div>
                <h3 className="font-medium mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-semibold mb-4">
            Start Shopping Fresh Today
          </h2>
          <p className="text-lg mb-6 opacity-90">
            Join thousands of happy customers enjoying farm-fresh produce
          </p>
          <Link to="/products">
            <Button
              size="lg"
              variant="secondary"
              className="bg-white text-primary hover:bg-white/90"
            >
              Browse Products
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}