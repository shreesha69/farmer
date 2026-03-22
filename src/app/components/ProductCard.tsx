import { Link } from "react-router";
import { ShoppingCart, Star } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent, CardFooter } from "./ui/card";
import { Badge } from "./ui/badge";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image: string;
  unit: string;
  rating?: number;
  farmer?: string;
  inStock?: boolean;
}

export default function ProductCard({
  id,
  name,
  price,
  image,
  unit,
  rating = 4.5,
  farmer = "Local Farm",
  inStock = true,
}: ProductCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <Link to={`/product/${id}`}>
        <div className="aspect-square overflow-hidden bg-muted">
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>
      
      <CardContent className="p-4">
        <Link to={`/product/${id}`}>
          <h3 className="font-medium line-clamp-2 hover:text-primary transition-colors">
            {name}
          </h3>
        </Link>
        
        <div className="flex items-center gap-1 mt-1 text-sm text-muted-foreground">
          <Star className="h-3 w-3 fill-accent text-accent" />
          <span>{rating}</span>
          <span className="mx-1">•</span>
          <span className="truncate">{farmer}</span>
        </div>
        
        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-lg font-semibold text-primary">₹{price}</span>
          <span className="text-sm text-muted-foreground">/ {unit}</span>
        </div>
        
        {!inStock && (
          <Badge variant="destructive" className="mt-2">Out of Stock</Badge>
        )}
      </CardContent>
      
      <CardFooter className="p-4 pt-0">
        <Button 
          className="w-full bg-primary hover:bg-primary/90"
          disabled={!inStock}
        >
          <ShoppingCart className="h-4 w-4 mr-2" />
          Add to Cart
        </Button>
      </CardFooter>
    </Card>
  );
}
