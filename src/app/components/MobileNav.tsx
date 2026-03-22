import { Link, useLocation } from "react-router";
import { Home, ShoppingBag, User, LayoutDashboard } from "lucide-react";

export default function MobileNav() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-white border-t shadow-lg">
      <div className="grid grid-cols-4 gap-1">
        <Link
          to="/"
          className={`flex flex-col items-center justify-center py-3 px-2 ${
            isActive("/") ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <Home className="h-5 w-5" />
          <span className="text-xs mt-1">Home</span>
        </Link>
        
        <Link
          to="/products"
          className={`flex flex-col items-center justify-center py-3 px-2 ${
            isActive("/products") ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <ShoppingBag className="h-5 w-5" />
          <span className="text-xs mt-1">Products</span>
        </Link>
        
        <Link
          to="/farmer-dashboard"
          className={`flex flex-col items-center justify-center py-3 px-2 ${
            isActive("/farmer-dashboard") ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <LayoutDashboard className="h-5 w-5" />
          <span className="text-xs mt-1">Dashboard</span>
        </Link>
        
        <Link
          to="/profile"
          className={`flex flex-col items-center justify-center py-3 px-2 ${
            isActive("/profile") ? "text-primary" : "text-muted-foreground"
          }`}
        >
          <User className="h-5 w-5" />
          <span className="text-xs mt-1">Profile</span>
        </Link>
      </div>
    </nav>
  );
}
