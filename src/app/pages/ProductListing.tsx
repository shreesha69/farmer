import { useState } from "react";
import ProductCard from "../components/ProductCard";
import { Button } from "../components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Slider } from "../components/ui/slider";
import { Checkbox } from "../components/ui/checkbox";
import { Label } from "../components/ui/label";
import { SlidersHorizontal } from "lucide-react";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "../components/ui/sheet";

export default function ProductListing() {
  const [priceRange, setPriceRange] = useState([0, 500]);

  const products = [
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
    {
      id: "7",
      name: "Fresh Organic Tomatoes",
      price: 42,
      unit: "kg",
      rating: 4.7,
      farmer: "Organic Fields",
      image: "https://images.unsplash.com/photo-1760727467302-0025e7fe9224?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwdG9tYXRvZXMlMjBiYXNrZXR8ZW58MXx8fHwxNzc0MTUwNjA1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      id: "8",
      name: "Mixed Vegetables",
      price: 50,
      unit: "kg",
      rating: 4.6,
      farmer: "Valley Farms",
      image: "https://images.unsplash.com/photo-1665315302321-46989ca7829a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBmYXJtJTIwbWFya2V0fGVufDF8fHx8MTc3NDE1NzA4MHww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  const categories = ["All", "Vegetables", "Fruits", "Dairy", "Grains"];

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Categories */}
      <div>
        <h3 className="font-medium mb-3">Categories</h3>
        <div className="space-y-2">
          {categories.map((category) => (
            <div key={category} className="flex items-center space-x-2">
              <Checkbox id={category} />
              <Label htmlFor={category} className="cursor-pointer">
                {category}
              </Label>
            </div>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-medium mb-3">Price Range</h3>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          max={500}
          step={10}
          className="mb-2"
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>₹{priceRange[0]}</span>
          <span>₹{priceRange[1]}</span>
        </div>
      </div>

      {/* Location */}
      <div>
        <h3 className="font-medium mb-3">Location</h3>
        <div className="space-y-2">
          {["Nearby", "Within 50km", "Within 100km", "All Locations"].map((location) => (
            <div key={location} className="flex items-center space-x-2">
              <Checkbox id={location} />
              <Label htmlFor={location} className="cursor-pointer">
                {location}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold mb-1">All Products</h1>
            <p className="text-muted-foreground">
              Showing {products.length} products
            </p>
          </div>

          <div className="flex items-center gap-2 w-full md:w-auto">
            {/* Mobile Filter */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline" className="md:hidden flex-1">
                  <SlidersHorizontal className="h-4 w-4 mr-2" />
                  Filters
                </Button>
              </SheetTrigger>
              <SheetContent side="left">
                <SheetHeader>
                  <SheetTitle>Filters</SheetTitle>
                </SheetHeader>
                <div className="mt-6">
                  <FilterContent />
                </div>
              </SheetContent>
            </Sheet>

            {/* Sort */}
            <Select defaultValue="popular">
              <SelectTrigger className="w-full md:w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Most Popular</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Highest Rated</SelectItem>
                <SelectItem value="newest">Newest First</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Desktop Filters */}
          <aside className="hidden lg:block">
            <div className="bg-white rounded-lg p-6 sticky top-20">
              <h2 className="font-semibold mb-4">Filters</h2>
              <FilterContent />
            </div>
          </aside>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {products.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
