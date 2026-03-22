import { useState } from "react";
import { useParams, Link } from "react-router";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { ShoppingCart, Heart, Star, Truck, Shield, MapPin, ChevronLeft } from "lucide-react";
import { toast } from "sonner";

export default function ProductDetails() {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  // Mock product data
  const product = {
    id: id || "1",
    name: "Fresh Organic Tomatoes",
    price: 40,
    unit: "kg",
    rating: 4.8,
    reviews: 234,
    farmer: "Green Valley Farm",
    location: "Pune, Maharashtra",
    inStock: true,
    description:
      "Hand-picked organic tomatoes grown without any chemicals or pesticides. Rich in vitamins and perfect for salads, cooking, and juices. Freshly harvested and delivered within 34-48 hours.",
    image: "https://images.unsplash.com/photo-1760727467302-0025e7fe9224?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwdG9tYXRvZXMlMjBiYXNrZXR8ZW58MXx8fHwxNzc0MTUwNjA1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    deliveryTime: "34-48 hours",
  };

  const handleAddToCart = () => {
    toast.success("Added to cart!", {
      description: `${quantity} kg of ${product.name}`,
    });
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 py-6">
        {/* Back Button */}
        <Link to="/products">
          <Button variant="ghost" className="mb-4">
            <ChevronLeft className="h-4 w-4 mr-2" />
            Back to Products
          </Button>
        </Link>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Product Image */}
          <div>
            <Card className="overflow-hidden">
              <img
                src={product.image}
                alt={product.name}
                className="w-full aspect-square object-cover"
              />
            </Card>
          </div>

          {/* Product Info */}
          <div>
            <div className="mb-4">
              <h1 className="text-2xl md:text-3xl font-semibold mb-2">
                {product.name}
              </h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-accent text-accent" />
                  <span className="font-medium text-foreground">
                    {product.rating}
                  </span>
                  <span>({product.reviews} reviews)</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{product.location}</span>
                </div>
              </div>
            </div>

            <Separator className="my-4" />

            {/* Price */}
            <div className="mb-6">
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-3xl font-semibold text-primary">
                  ₹{product.price}
                </span>
                <span className="text-muted-foreground">/ {product.unit}</span>
              </div>
              {product.inStock ? (
                <Badge className="bg-primary/10 text-primary">In Stock</Badge>
              ) : (
                <Badge variant="destructive">Out of Stock</Badge>
              )}
            </div>

            {/* Farmer Info */}
            <Card className="p-4 mb-6 bg-muted/50">
              <p className="text-sm text-muted-foreground mb-1">Sold by</p>
              <p className="font-medium">{product.farmer}</p>
            </Card>

            {/* Quantity Selector */}
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2">Quantity</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center border rounded-lg">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  >
                    -
                  </Button>
                  <span className="w-12 text-center">{quantity}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setQuantity(quantity + 1)}
                  >
                    +
                  </Button>
                </div>
                <span className="text-muted-foreground">{product.unit}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-6">
              <Button
                className="flex-1 bg-primary hover:bg-primary/90"
                size="lg"
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </Button>
              <Button variant="outline" size="lg">
                <Heart className="h-5 w-5" />
              </Button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-2 text-sm">
                <Truck className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Fast Delivery</p>
                  <p className="text-muted-foreground">{product.deliveryTime}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Shield className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Quality Assured</p>
                  <p className="text-muted-foreground">100% Organic</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Card className="p-6">
          <Tabs defaultValue="description">
            <TabsList className="grid w-full md:w-auto grid-cols-3">
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="reviews">Reviews</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="mt-4">
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
            </TabsContent>
            <TabsContent value="details" className="mt-4">
              <div className="space-y-2">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Origin</span>
                  <span className="font-medium">{product.location}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Type</span>
                  <span className="font-medium">Organic</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Delivery</span>
                  <span className="font-medium">{product.deliveryTime}</span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Storage</span>
                  <span className="font-medium">Refrigerate after opening</span>
                </div>
              </div>
            </TabsContent>
            <TabsContent value="reviews" className="mt-4">
              <div className="space-y-4">
                <div className="pb-4 border-b">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className="h-4 w-4 fill-accent text-accent"
                        />
                      ))}
                    </div>
                    <span className="font-medium">Excellent Quality!</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Very fresh tomatoes. Received in perfect condition. Will order
                    again!
                  </p>
                  <p className="text-xs text-muted-foreground">
                    - Priya S., 2 days ago
                  </p>
                </div>
                <div className="pb-4 border-b">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex">
                      {[1, 2, 3, 4].map((star) => (
                        <Star
                          key={star}
                          className="h-4 w-4 fill-accent text-accent"
                        />
                      ))}
                      <Star className="h-4 w-4 text-accent" />
                    </div>
                    <span className="font-medium">Good Product</span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Fresh and organic. Delivery was on time.
                  </p>
                  <p className="text-xs text-muted-foreground">
                    - Rahul M., 1 week ago
                  </p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </Card>
      </div>
    </div>
  );
}
