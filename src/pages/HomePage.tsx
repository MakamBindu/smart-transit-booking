
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SearchForm } from '@/components/ui/SearchForm';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import FadeIn from '@/components/animations/FadeIn';
import { 
  TrendingUp, 
  Shield, 
  Clock, 
  Smartphone, 
  MapPin, 
  Train, 
  Ticket, 
  Calendar,
  ChevronRight,
  Star 
} from 'lucide-react';

export default function HomePage() {
  const { toast } = useToast();
  const [searchCount, setSearchCount] = useState(0);
  
  const handleSearch = (data: any) => {
    setSearchCount(prev => prev + 1);
    
    toast({
      title: "Search initiated",
      description: `Searching trains from ${data.from} to ${data.to}`,
    });
  };
  
  const popularRoutes = [
    { from: 'Visakhapatnam', to: 'Hyderabad', price: 850 },
    { from: 'Vijayawada', to: 'Chennai', price: 650 },
    { from: 'Tirupati', to: 'Bangalore', price: 750 },
    { from: 'Rajahmundry', to: 'Vijayawada', price: 350 },
    { from: 'Kakinada', to: 'Hyderabad', price: 950 },
    { from: 'Nellore', to: 'Chennai', price: 450 },
  ];
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-16 md:pt-40 md:pb-20 bg-gradient-to-b from-background to-secondary/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <FadeIn className="space-y-4">
              <Badge className="mb-4 bg-rail-100 text-rail-800 hover:bg-rail-200">Simple. Fast. Reliable.</Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
                Book Train Tickets with Ease
              </h1>
              <p className="text-lg text-muted-foreground">
                Experience seamless train travel booking across India. Find the best routes, 
                book tickets, and enjoy your journey through Andhra Pradesh and beyond.
              </p>
            </FadeIn>
          </div>
          
          <FadeIn delay={200}>
            <SearchForm onSearch={handleSearch} />
          </FadeIn>
          
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <FadeIn delay={400} className="feature-card">
              <TrendingUp className="h-10 w-10 text-rail-500 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Live Train Status</h3>
              <p className="text-muted-foreground">
                Track your train in real-time with accurate updates on delays and arrivals.
              </p>
            </FadeIn>
            
            <FadeIn delay={500} className="feature-card">
              <Shield className="h-10 w-10 text-rail-500 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Secure Booking</h3>
              <p className="text-muted-foreground">
                Your data is protected with industry-standard encryption and secure payments.
              </p>
            </FadeIn>
            
            <FadeIn delay={600} className="feature-card">
              <Clock className="h-10 w-10 text-rail-500 mb-4" />
              <h3 className="text-lg font-semibold mb-2">24/7 Support</h3>
              <p className="text-muted-foreground">
                Our customer service team is available around the clock to assist you.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>
      
      {/* Popular Routes Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <FadeIn>
              <Badge className="mb-4 bg-rail-100 text-rail-800 hover:bg-rail-200">Popular Destinations</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Trending Routes</h2>
              <p className="text-lg text-muted-foreground">
                Discover the most popular train routes chosen by our travelers
              </p>
            </FadeIn>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularRoutes.map((route, index) => (
              <FadeIn 
                key={index} 
                delay={300 + index * 100} 
                direction="up" 
                distance={10}
                className="premium-card rounded-xl p-6 hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-start justify-between">
                  <div className="space-y-4">
                    <div className="flex items-center gap-8">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1">
                          <MapPin size={14} className="text-rail-500" />
                          <p className="text-sm text-muted-foreground">From</p>
                        </div>
                        <p className="font-medium">{route.from}</p>
                      </div>
                      
                      <div className="space-y-1">
                        <div className="flex items-center gap-1">
                          <MapPin size={14} className="text-rail-500" />
                          <p className="text-sm text-muted-foreground">To</p>
                        </div>
                        <p className="font-medium">{route.to}</p>
                      </div>
                    </div>
                    
                    <div>
                      <p className="text-sm text-muted-foreground">Starting from</p>
                      <p className="text-2xl font-semibold">₹{route.price}</p>
                    </div>
                  </div>
                  
                  <div className="h-14 w-14 rounded-full bg-rail-100 flex items-center justify-center">
                    <Train className="w-6 h-6 text-rail-600" />
                  </div>
                </div>
                
                <div className="mt-6">
                  <Link to={`/search?from=${route.from.toLowerCase().replace(' ', '-')}&to=${route.to.toLowerCase().replace(' ', '-')}`}>
                    <Button variant="outline" className="w-full">
                      View Schedules
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>
                  </Link>
                </div>
              </FadeIn>
            ))}
          </div>
          
          <div className="mt-10 text-center">
            <Link to="/search">
              <Button variant="secondary" size="lg">
                View All Routes
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* How It Works Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-background to-secondary/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <FadeIn>
              <Badge className="mb-4 bg-rail-100 text-rail-800 hover:bg-rail-200">Quick & Easy</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">How It Works</h2>
              <p className="text-lg text-muted-foreground">
                Book your train tickets in just a few simple steps
              </p>
            </FadeIn>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <FadeIn delay={300} className="text-center">
              <div className="w-16 h-16 rounded-full bg-rail-100 flex items-center justify-center mx-auto mb-4">
                <Search className="w-6 h-6 text-rail-600" />
              </div>
              <div className="relative mb-4 md:mb-0 md:pb-8">
                <h3 className="text-xl font-semibold mb-2">Search</h3>
                <p className="text-muted-foreground">Enter your source, destination and travel date</p>
                <div className="hidden md:block absolute bottom-0 right-0 w-8 h-[2px] bg-rail-300"></div>
                <div className="hidden md:block absolute bottom-1 right-[-12px] w-6 h-6 rounded-full bg-rail-100 flex items-center justify-center">
                  <ChevronRight className="w-3.5 h-3.5 text-rail-600" />
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={400} className="text-center">
              <div className="w-16 h-16 rounded-full bg-rail-100 flex items-center justify-center mx-auto mb-4">
                <Calendar className="w-6 h-6 text-rail-600" />
              </div>
              <div className="relative mb-4 md:mb-0 md:pb-8">
                <h3 className="text-xl font-semibold mb-2">Select</h3>
                <p className="text-muted-foreground">Choose from available trains and seat options</p>
                <div className="hidden md:block absolute bottom-0 right-0 w-8 h-[2px] bg-rail-300"></div>
                <div className="hidden md:block absolute bottom-1 right-[-12px] w-6 h-6 rounded-full bg-rail-100 flex items-center justify-center">
                  <ChevronRight className="w-3.5 h-3.5 text-rail-600" />
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={500} className="text-center">
              <div className="w-16 h-16 rounded-full bg-rail-100 flex items-center justify-center mx-auto mb-4">
                <CreditCard className="w-6 h-6 text-rail-600" />
              </div>
              <div className="relative mb-4 md:mb-0 md:pb-8">
                <h3 className="text-xl font-semibold mb-2">Pay</h3>
                <p className="text-muted-foreground">Complete payment securely with multiple options</p>
                <div className="hidden md:block absolute bottom-0 right-0 w-8 h-[2px] bg-rail-300"></div>
                <div className="hidden md:block absolute bottom-1 right-[-12px] w-6 h-6 rounded-full bg-rail-100 flex items-center justify-center">
                  <ChevronRight className="w-3.5 h-3.5 text-rail-600" />
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={600} className="text-center">
              <div className="w-16 h-16 rounded-full bg-rail-100 flex items-center justify-center mx-auto mb-4">
                <Ticket className="w-6 h-6 text-rail-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Travel</h3>
                <p className="text-muted-foreground">Get e-tickets instantly on your device</p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
      
      {/* App Features Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <FadeIn direction="left">
              <div className="max-w-lg">
                <Badge className="mb-4 bg-rail-100 text-rail-800 hover:bg-rail-200">Mobile App</Badge>
                <h2 className="text-3xl md:text-4xl font-bold mb-6">Download Our App</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  Get the RailPass Express app on your phone for the best booking experience. Manage bookings, 
                  check PNR status, and get real-time updates on the go.
                </p>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-rail-100 flex items-center justify-center text-rail-600">
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">Offline Access</h3>
                      <p className="text-muted-foreground">Access your tickets even without internet connection</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-rail-100 flex items-center justify-center text-rail-600">
                      <TrendingUp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">Live Tracking</h3>
                      <p className="text-muted-foreground">Get real-time updates on train status and platform changes</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-rail-100 flex items-center justify-center text-rail-600">
                      <Bell className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-medium mb-1">Instant Notifications</h3>
                      <p className="text-muted-foreground">Get alerts for booking confirmations, cancellations, and delays</p>
                    </div>
                  </div>
                </div>
                
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button className="bg-black text-white hover:bg-black/90 flex items-center gap-2">
                    <AppleIcon className="h-5 w-5" />
                    App Store
                  </Button>
                  <Button className="bg-black text-white hover:bg-black/90 flex items-center gap-2">
                    <PlayStoreIcon className="h-5 w-5" />
                    Google Play
                  </Button>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn direction="right" delay={300}>
              <div className="relative mx-auto max-w-sm lg:max-w-md">
                <div className="relative z-10 rounded-[2.5rem] overflow-hidden border-8 border-foreground/5 shadow-xl">
                  <img 
                    src="https://cdn.pixabay.com/photo/2017/01/29/12/25/mobile-phone-2017983_1280.jpg" 
                    alt="RailPass Express Mobile App" 
                    className="w-full h-auto"
                  />
                </div>
                <div className="absolute -top-5 -bottom-5 -right-5 -left-5 bg-gradient-to-br from-rail-300/20 to-rail-500/20 rounded-[3rem] -z-10"></div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
      
      {/* Testimonials Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-background to-secondary/30">
        <div className="container">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <FadeIn>
              <Badge className="mb-4 bg-rail-100 text-rail-800 hover:bg-rail-200">Testimonials</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Users Say</h2>
              <p className="text-lg text-muted-foreground">
                Don't just take our word for it - hear from our satisfied users
              </p>
            </FadeIn>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FadeIn delay={300} className="glass-card rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                {[1, 2, 3, 4, 5].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-rail-500 text-rail-500" />
                ))}
              </div>
              <p className="mb-4">
                "The booking process was incredibly smooth. I got my tickets in seconds and the interface
                is so intuitive. Easily booked my trip from Visakhapatnam to Hyderabad!"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rail-100 flex items-center justify-center">
                  <User className="w-4.5 h-4.5 text-rail-600" />
                </div>
                <div>
                  <p className="font-medium">Priya Sharma</p>
                  <p className="text-sm text-muted-foreground">Frequent Traveler</p>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={400} className="glass-card rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                {[1, 2, 3, 4, 5].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-rail-500 text-rail-500" />
                ))}
              </div>
              <p className="mb-4">
                "I love the real-time tracking feature. It helped me plan my arrival at Vijayawada station
                perfectly. The sleeper class ticket management is also very well designed."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rail-100 flex items-center justify-center">
                  <User className="w-4.5 h-4.5 text-rail-600" />
                </div>
                <div>
                  <p className="font-medium">Ravi Kumar</p>
                  <p className="text-sm text-muted-foreground">Business Traveler</p>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={500} className="glass-card rounded-xl p-6">
              <div className="flex items-center gap-2 mb-4">
                {[1, 2, 3, 4].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-rail-500 text-rail-500" />
                ))}
                <Star className="w-4 h-4 text-muted" />
              </div>
              <p className="mb-4">
                "Customer service was exceptional when I needed to change my booking from Tirupati to Bangalore. 
                The process was hassle-free and the refund was processed promptly."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rail-100 flex items-center justify-center">
                  <User className="w-4.5 h-4.5 text-rail-600" />
                </div>
                <div>
                  <p className="font-medium">Anand Reddy</p>
                  <p className="text-sm text-muted-foreground">Vacation Traveler</p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="py-16 md:py-20 bg-white">
        <div className="container">
          <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden bg-gradient-to-br from-rail-500 to-rail-700 text-white shadow-lg">
            <div className="p-8 md:p-12 text-center">
              <FadeIn>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Book Your Next Journey?</h2>
                <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
                  Discover the convenience of modern train travel booking across Andhra Pradesh and beyond. 
                  Find your route, select your seats, and get your tickets instantly.
                </p>
                <div className="flex flex-wrap justify-center gap-4">
                  <Link to="/search">
                    <Button className="bg-white text-rail-700 hover:bg-white/90" size="lg">
                      Search Trains Now
                    </Button>
                  </Link>
                  <Link to="/login">
                    <Button variant="outline" className="border-white text-white hover:bg-white/10" size="lg">
                      Sign Up Free
                    </Button>
                  </Link>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>
      
      <Footer />
    </div>
  );
}

// Custom icons
function Search(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

function CreditCard(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  );
}

function Bell(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  );
}

function User(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  );
}

function AppleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.87 1.17-.28 2.3-.99 3.46-.84 1.47.2 2.58.89 3.3 2.23-3.05 1.63-2.5 5.5.22 6.66-.59 1.36-1.27 2.71-2.06 4.05ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.26 2.32-2.07 4.4-3.74 4.25Z" />
    </svg>
  );
}

function PlayStoreIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <path d="M4.42 3.46c-.25.13-.45.37-.56.66-.11.25-.16.56-.16 1v13.76c0 .45.05.76.16 1.01.11.25.31.49.56.61l.07.03 7.5-9.07-7.57-8Z" />
      <path d="M13.99 12 12 9.46l-7.5 9.07c.14.06.31.11.5.11.21 0 .4-.05.62-.16l8.29-4.79-.92-1.69Z" />
      <path d="m13.99 12 .92 1.69 1.52-.87c.97-.56.97-1.46 0-2.02l-1.52-.87-.92 1.69L13.99 12Z" />
      <path d="m12 9.46 1.99 2.54.92-1.69-2.13-1.24L12 9.46Z" />
      <path d="m12 9.46-8.37-4.83c-.21-.11-.41-.16-.62-.16-.19 0-.36.05-.5.11l7.5 9.07L12 9.46Z" />
    </svg>
  );
}
