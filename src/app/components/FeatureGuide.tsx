import { Card } from "./ui/card";
import { Link } from "react-router";
import { Button } from "./ui/button";
import { 
  Home, ShoppingBag, Package, ShoppingCart, CreditCard, 
  User, LayoutDashboard, Shield, MessageCircle 
} from "lucide-react";

export default function FeatureGuide() {
  const features = [
    {
      title: "Landing Page",
      path: "/",
      icon: <Home className="h-6 w-6" />,
      description: "Hero banner, featured products, categories, and call-to-action sections",
      highlights: ["Responsive hero section", "Category browsing", "Featured products grid", "Why choose us features"]
    },
    {
      title: "Product Listing",
      path: "/products",
      icon: <ShoppingBag className="h-6 w-6" />,
      description: "Browse all products with advanced filtering and sorting options",
      highlights: ["Filter by category, price, location", "Sort by various criteria", "Grid layout", "Mobile filters"]
    },
    {
      title: "Product Details",
      path: "/product/1",
      icon: <Package className="h-6 w-6" />,
      description: "Detailed product view with images, pricing, and farmer information",
      highlights: ["Large product image", "Quantity selector", "Add to cart", "Delivery time (34-48hrs)", "Product reviews"]
    },
    {
      title: "Shopping Cart",
      path: "/cart",
      icon: <ShoppingCart className="h-6 w-6" />,
      description: "Manage cart items and view order summary",
      highlights: ["Update quantities", "Remove items", "Order total", "Delivery fee calculation"]
    },
    {
      title: "Checkout",
      path: "/checkout",
      icon: <CreditCard className="h-6 w-6" />,
      description: "Complete purchase with address and payment details",
      highlights: ["Delivery address form", "Payment methods (UPI, Card, COD)", "Order summary", "Estimated delivery"]
    },
    {
      title: "User Profile",
      path: "/profile",
      icon: <User className="h-6 w-6" />,
      description: "View orders, manage wishlist, and edit account details",
      highlights: ["Order history", "Wishlist management", "Account settings", "Editable profile"]
    },
    {
      title: "Farmer Dashboard",
      path: "/farmer-dashboard",
      icon: <LayoutDashboard className="h-6 w-6" />,
      description: "Manage products, view orders, and track earnings",
      highlights: ["Add/edit products", "Order management", "Earnings charts", "Analytics dashboard", "Product stats"]
    },
    {
      title: "Admin Panel",
      path: "/admin",
      icon: <Shield className="h-6 w-6" />,
      description: "Platform administration and moderation",
      highlights: ["User management", "Product moderation", "Analytics dashboard", "Revenue tracking", "Sidebar navigation"]
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">FarmMarket Platform Guide</h1>
          <p className="text-lg text-muted-foreground">
            A comprehensive multi-vendor farmer marketplace with modern, clean design
          </p>
        </div>

        {/* Key Features */}
        <Card className="p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Platform Highlights</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="mt-1">✅</div>
              <div>
                <h3 className="font-medium">Mobile-First Design</h3>
                <p className="text-sm text-muted-foreground">Responsive across all devices with touch-friendly UI</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-1">✅</div>
              <div>
                <h3 className="font-medium">AI Chatbot</h3>
                <p className="text-sm text-muted-foreground">Floating chat button with intelligent assistant</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-1">✅</div>
              <div>
                <h3 className="font-medium">Multi-Vendor Support</h3>
                <p className="text-sm text-muted-foreground">Farmers can list products and manage their inventory</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="mt-1">✅</div>
              <div>
                <h3 className="font-medium">Complete E-commerce Flow</h3>
                <p className="text-sm text-muted-foreground">Browse, cart, checkout with multiple payment options</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Color Palette */}
        <Card className="p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Design System</h2>
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div>
              <div className="h-16 rounded-lg bg-primary mb-2"></div>
              <p className="text-sm font-medium">Primary Green</p>
              <p className="text-xs text-muted-foreground">#2E7D32</p>
            </div>
            <div>
              <div className="h-16 rounded-lg bg-secondary mb-2"></div>
              <p className="text-sm font-medium">Light Green</p>
              <p className="text-xs text-muted-foreground">#A5D6A7</p>
            </div>
            <div>
              <div className="h-16 rounded-lg bg-accent mb-2"></div>
              <p className="text-sm font-medium">Orange Accent</p>
              <p className="text-xs text-muted-foreground">#FF9800</p>
            </div>
          </div>
          <p className="text-sm text-muted-foreground">
            Fresh, organic theme with agriculture-friendly colors and modern e-commerce styling
          </p>
        </Card>

        {/* All Screens */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-6">Available Screens</h2>
          <div className="grid gap-4">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
                <div className="flex items-start gap-4">
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center text-primary flex-shrink-0">
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-lg">{feature.title}</h3>
                      <Link to={feature.path}>
                        <Button size="sm" variant="outline">View Page</Button>
                      </Link>
                    </div>
                    <p className="text-muted-foreground mb-3">{feature.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {feature.highlights.map((highlight, i) => (
                        <span key={i} className="text-xs bg-muted px-2 py-1 rounded">
                          {highlight}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Mobile Features */}
        <Card className="p-6 mb-8">
          <h2 className="text-2xl font-semibold mb-4">Mobile Enhancements</h2>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">📱</span>
              <div>
                <span className="font-medium">Bottom Navigation</span>
                <p className="text-sm text-muted-foreground">Easy thumb-friendly navigation on mobile devices</p>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">🔍</span>
              <div>
                <span className="font-medium">Mobile Search</span>
                <p className="text-sm text-muted-foreground">Dedicated search bar below header on mobile</p>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">💬</span>
              <div>
                <span className="font-medium">Responsive Chatbot</span>
                <p className="text-sm text-muted-foreground">Full-screen chat on mobile, popup on desktop</p>
              </div>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary mt-1">🎯</span>
              <div>
                <span className="font-medium">Touch-Optimized</span>
                <p className="text-sm text-muted-foreground">Large tap targets and swipe-friendly interfaces</p>
              </div>
            </li>
          </ul>
        </Card>

        {/* Technical Stack */}
        <Card className="p-6">
          <h2 className="text-2xl font-semibold mb-4">Technical Stack</h2>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <h3 className="font-medium mb-2">Frontend</h3>
              <ul className="space-y-1 text-muted-foreground">
                <li>• React 18</li>
                <li>• React Router (Data mode)</li>
                <li>• Tailwind CSS v4</li>
                <li>• Radix UI Components</li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-2">Features</h3>
              <ul className="space-y-1 text-muted-foreground">
                <li>• Recharts for analytics</li>
                <li>• Lucide React icons</li>
                <li>• Sonner for toasts</li>
                <li>• Form validation</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
