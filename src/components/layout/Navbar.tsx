
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, Train, Bus, Utensils, Heart, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu"

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  
  useEffect(() => {
    // Close mobile menu when route changes
    setIsMenuOpen(false);
  }, [location.pathname]);
  
  const isActive = (path: string) => location.pathname === path;

  const handleGoBack = () => {
    window.history.back();
  };
  
  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled 
        ? "py-3 bg-gradient-to-r from-amber-50 to-orange-50 shadow-md backdrop-blur-md" 
        : "py-5 bg-gradient-to-r from-amber-100/70 to-orange-100/70 backdrop-blur-sm"
    )}>
      <div className="container flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center text-white shadow-lg transform hover:scale-105 transition-transform">
            <div className="font-bold text-xl">RB</div>
          </div>
          <div className="flex flex-col items-start">
            <span className="text-xl font-bold tracking-tight text-amber-900">RABUOD</span>
            <span className="text-xs text-amber-700 -mt-1">Rail · Bus · Food</span>
          </div>
        </Link>
        
        {/* Back Button - Only show if not on home page */}
        {location.pathname !== '/' && (
          <Button 
            variant="ghost" 
            size="sm" 
            className="absolute left-4 top-1/2 transform -translate-y-1/2 md:relative md:left-0 md:top-0 md:transform-none md:mr-4"
            onClick={handleGoBack}
          >
            <ArrowLeft size={16} className="mr-1" />
            Back
          </Button>
        )}
        
        {/* Desktop Navigation */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList className="gap-0.5">
            <NavigationMenuItem>
              <Link to="/">
                <Button variant={isActive('/') ? "secondary" : "ghost"} className="rounded-full px-5 font-medium">
                  Home
                </Button>
              </Link>
            </NavigationMenuItem>
            
            <NavigationMenuItem>
              <NavigationMenuTrigger className={cn(
                "rounded-full px-5 font-medium",
                isActive('/search') && "bg-secondary text-secondary-foreground"
              )}>
                <Train size={16} className="mr-1" />
                <span>Trains</span>
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                  <Link to="/search" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-secondary hover:text-secondary-foreground focus:bg-secondary focus:text-secondary-foreground">
                    <div className="text-sm font-medium leading-none">Find Trains</div>
                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                      Search for trains based on origin, destination, and date
                    </p>
                  </Link>
                  <a 
                    href="https://trackmytrain.co.in/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-secondary hover:text-secondary-foreground focus:bg-secondary focus:text-secondary-foreground"
                  >
                    <div className="text-sm font-medium leading-none">Live Train Status</div>
                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                      Track your train in real-time with accurate updates
                    </p>
                  </a>
                  <Link to="/profile" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-secondary hover:text-secondary-foreground focus:bg-secondary focus:text-secondary-foreground">
                    <div className="text-sm font-medium leading-none">My Train Tickets</div>
                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                      View your upcoming and past train tickets
                    </p>
                  </Link>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            
            <NavigationMenuItem>
              <NavigationMenuTrigger className={cn(
                "rounded-full px-5 font-medium",
                isActive('/bus/search') && "bg-secondary text-secondary-foreground"
              )}>
                <Bus size={16} className="mr-1" />
                <span>Buses</span>
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                  <Link to="/bus/search" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-secondary hover:text-secondary-foreground focus:bg-secondary focus:text-secondary-foreground">
                    <div className="text-sm font-medium leading-none">Find Buses</div>
                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                      Search for buses based on origin, destination, and date
                    </p>
                  </Link>
                  <Link to="/profile" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-secondary hover:text-secondary-foreground focus:bg-secondary focus:text-secondary-foreground">
                    <div className="text-sm font-medium leading-none">My Bus Tickets</div>
                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                      View your upcoming and past bus tickets
                    </p>
                  </Link>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
            
            <NavigationMenuItem>
              <NavigationMenuTrigger className={cn(
                "rounded-full px-5 font-medium",
                isActive('/food') && "bg-secondary text-secondary-foreground"
              )}>
                <Utensils size={16} className="mr-1" />
                <span>Food</span>
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <div className="grid w-[400px] gap-3 p-4 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                  <Link to="/food" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-secondary hover:text-secondary-foreground focus:bg-secondary focus:text-secondary-foreground">
                    <div className="text-sm font-medium leading-none">Browse Menu</div>
                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                      Browse our selection of delicious meals for your journey
                    </p>
                  </Link>
                  <Link to="/food/cart" className="block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-secondary hover:text-secondary-foreground focus:bg-secondary focus:text-secondary-foreground">
                    <div className="text-sm font-medium leading-none">Food Cart</div>
                    <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                      View and manage your food order
                    </p>
                  </Link>
                </div>
              </NavigationMenuContent>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
        
        {/* User Authentication Button */}
        <div className="hidden md:block">
          <Link to="/login">
            <Button 
              variant="outline" 
              size="sm" 
              className="rounded-full px-5 border-amber-300 bg-gradient-to-r from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100"
            >
              <User size={18} className="mr-2 text-amber-700" />
              <span className="text-amber-900">Sign In</span>
            </Button>
          </Link>
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden p-2 rounded-full bg-amber-100 text-amber-900 hover:bg-amber-200"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      
      {/* Mobile Navigation */}
      <div className={cn(
        "fixed inset-0 bg-gradient-to-br from-amber-50 to-orange-50 z-40 pt-24 px-4 transition-transform duration-300 md:hidden",
        isMenuOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <nav className="flex flex-col gap-2">
          <Link to="/" className={cn(
            "py-3 px-4 rounded-xl transition-colors flex items-center gap-2",
            isActive('/') ? "bg-amber-100 text-amber-900 font-medium" : "text-amber-700"
          )}>
            <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white">
              <Heart size={16} />
            </div>
            <span>Home</span>
          </Link>
          <Link to="/search" className={cn(
            "py-3 px-4 rounded-xl transition-colors flex items-center gap-2",
            isActive('/search') ? "bg-amber-100 text-amber-900 font-medium" : "text-amber-700"
          )}>
            <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white">
              <Train size={16} />
            </div>
            <span>Find Trains</span>
          </Link>
          <a 
            href="https://trackmytrain.co.in/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="py-3 px-4 rounded-xl transition-colors flex items-center gap-2 text-amber-700"
          >
            <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white">
              <Train size={16} />
            </div>
            <span>Live Train Status</span>
          </a>
          <Link to="/bus/search" className={cn(
            "py-3 px-4 rounded-xl transition-colors flex items-center gap-2",
            isActive('/bus/search') ? "bg-amber-100 text-amber-900 font-medium" : "text-amber-700"
          )}>
            <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white">
              <Bus size={16} />
            </div>
            <span>Find Buses</span>
          </Link>
          <Link to="/food" className={cn(
            "py-3 px-4 rounded-xl transition-colors flex items-center gap-2",
            isActive('/food') ? "bg-amber-100 text-amber-900 font-medium" : "text-amber-700"
          )}>
            <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white">
              <Utensils size={16} />
            </div>
            <span>Order Food</span>
          </Link>
          <Link to="/profile" className={cn(
            "py-3 px-4 rounded-xl transition-colors flex items-center gap-2",
            isActive('/profile') ? "bg-amber-100 text-amber-900 font-medium" : "text-amber-700"
          )}>
            <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center text-white">
              <User size={16} />
            </div>
            <span>My Profile</span>
          </Link>
          
          <div className="border-t border-amber-200 my-4"></div>
          
          <Link to="/login" className="py-3 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white text-center font-medium shadow-md">
            Sign In
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
