import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Train, Bus, Utensils, MapPin, Calendar, Users, ArrowRight, Shield, Clock, Star, Ticket, CreditCard, HelpCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import SearchForm from '@/components/ui/SearchForm';
import Navbar from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import FadeIn from '@/components/animations/FadeIn';

const Index = () => {
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const services = [
    {
      id: 'train',
      title: 'Train Booking',
      icon: <Train size={32} className="text-amber-600" />,
      description: 'Book train tickets across Andhra Pradesh and India',
      color: 'bg-amber-50 border-amber-200',
    },
    {
      id: 'bus',
      title: 'Bus Booking',
      icon: <Bus size={32} className="text-amber-600" />,
      description: 'Book bus tickets for routes in Andhra Pradesh',
      color: 'bg-amber-50 border-amber-200',
    },
    {
      id: 'food',
      title: 'Food Delivery',
      icon: <Utensils size={32} className="text-amber-600" />,
      description: 'Order food for train or bus journey',
      color: 'bg-amber-50 border-amber-200',
    },
  ];

  const features = [
    {
      title: "E-Ticket Generation",
      description: "Digital ticket generation for express and local trains and buses",
      icon: <Ticket className="text-amber-600" size={20} />,
    },
    {
      title: "Live Train Status",
      description: "View train schedules and track real-time movement",
      icon: <Clock className="text-amber-600" size={20} />,
    },
    {
      title: "RAC Bookings",
      description: "Reservation Against Cancellation tickets at discounted rates",
      icon: <Star className="text-amber-600" size={20} />,
    },
    {
      title: "Special Accommodations",
      description: "Lower berth allocation for senior citizens and pregnant ladies",
      icon: <Shield className="text-amber-600" size={20} />,
    },
    {
      title: "Food Ordering",
      description: "Order food for delivery during your train or bus journey",
      icon: <Utensils className="text-amber-600" size={20} />,
    },
    {
      title: "Secure Payments",
      description: "Multiple safe payment options for your convenience",
      icon: <CreditCard className="text-amber-600" size={20} />,
    },
  ];

  const handleServiceSelect = (serviceId: string) => {
    setSelectedService(serviceId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-28 pb-16 px-4 bg-gradient-to-br from-amber-100 to-orange-100 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1589462599343-0b233ae2f339')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-amber-900 leading-tight">
              Welcome to <span className="text-orange-600">RABUOD</span> <br className="hidden md:block" />
              Your Complete Travel Companion
            </h1>
            <p className="text-xl text-amber-800 max-w-2xl mx-auto mb-8">
              Your one-stop platform for train bookings, bus travel, and food delivery
              across Andhra Pradesh
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Button 
                onClick={() => navigate('/search')}
                className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 px-6 py-6 h-auto text-lg shadow-lg"
              >
                Book a Train
                <ArrowRight className="ml-2" />
              </Button>
              <Button 
                onClick={() => navigate('/bus/search')}
                variant="outline"
                className="rounded-full border-amber-300 bg-white hover:bg-amber-50 px-6 py-6 h-auto text-lg text-amber-900 shadow-md"
              >
                Find Buses
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Service Selection */}
      <section className="max-w-6xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-amber-900 mb-4">Our Services</h2>
          <p className="text-amber-700 max-w-2xl mx-auto">
            Choose from our range of travel and food services designed for your comfort
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service) => (
            <Card 
              key={service.id}
              className={`cursor-pointer transition-all duration-300 hover:shadow-lg overflow-hidden ${
                selectedService === service.id ? 'ring-2 ring-amber-500 shadow-md' : ''
              } ${service.color} rounded-2xl`}
              onClick={() => handleServiceSelect(service.id)}
            >
              <div className="p-6 flex flex-col items-center text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center mb-4 shadow-md text-white">
                  {service.icon}
                </div>
                <h3 className="text-xl font-semibold mb-2 text-amber-900">{service.title}</h3>
                <p className="text-amber-700 mb-4">{service.description}</p>
              </div>
            </Card>
          ))}
        </div>

        {selectedService && (
          <FadeIn>
            <div className="mt-12">
              <h3 className="text-2xl font-semibold mb-6 text-center text-amber-900">
                {selectedService === 'train' ? 'Search Train Routes' : 
                selectedService === 'bus' ? 'Search Bus Routes' : 
                'Order Food for Your Journey'}
              </h3>
              
              {selectedService === 'train' && (
                <div className="max-w-4xl mx-auto glass-card p-6">
                  <SearchForm />
                </div>
              )}
              
              {selectedService === 'bus' && (
                <div className="max-w-4xl mx-auto glass-card p-8">
                  <p className="text-center text-amber-700 mb-6">
                    Search and book bus tickets from major cities in Andhra Pradesh
                  </p>
                  <div className="flex flex-wrap gap-4 justify-center mb-8">
                    <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-sm border border-amber-200">
                      <MapPin size={18} className="text-amber-600 mr-2" />
                      <span className="text-amber-900">Vijayawada</span>
                    </div>
                    <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-sm border border-amber-200">
                      <MapPin size={18} className="text-amber-600 mr-2" />
                      <span className="text-amber-900">Hyderabad</span>
                    </div>
                    <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-sm border border-amber-200">
                      <Calendar size={18} className="text-amber-600 mr-2" />
                      <span className="text-amber-900">Today</span>
                    </div>
                    <div className="flex items-center bg-white rounded-full px-4 py-2 shadow-sm border border-amber-200">
                      <Users size={18} className="text-amber-600 mr-2" />
                      <span className="text-amber-900">1 Passenger</span>
                    </div>
                  </div>
                  <div className="flex justify-center">
                    <Button 
                      onClick={() => navigate('/bus/search')} 
                      className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 px-6 py-6 h-auto text-lg shadow-lg"
                    >
                      Browse Bus Routes
                      <ArrowRight className="ml-2" />
                    </Button>
                  </div>
                </div>
              )}
              
              {selectedService === 'food' && (
                <div className="max-w-4xl mx-auto glass-card p-8">
                  <p className="text-center text-amber-700 mb-6">
                    Order delicious meals for your journey from local restaurants
                  </p>
                  <div className="flex justify-center">
                    <Button 
                      onClick={() => navigate('/food')} 
                      className="rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 px-6 py-6 h-auto text-lg shadow-lg"
                    >
                      Browse Food Menu
                      <ArrowRight className="ml-2" />
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </FadeIn>
        )}
      </section>

      {/* Features Section */}
      <section className="bg-gradient-to-br from-amber-100 to-orange-100 py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-amber-900 mb-4">Designed For You</h2>
            <p className="text-amber-700 max-w-2xl mx-auto">
              Experience the best features to make your journey comfortable and hassle-free
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="feature-card group">
                <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-amber-500/10 group-hover:bg-amber-500/20 flex items-center justify-center text-amber-600 transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3 text-amber-900">{feature.title}</h3>
                <p className="text-amber-700">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
      {/* Live Status Section */}
      <section className="py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl overflow-hidden shadow-lg p-8 glass-card">
            <div className="flex flex-col md:flex-row items-center">
              <div className="md:w-1/2 mb-8 md:mb-0 md:pr-8">
                <h2 className="text-3xl font-bold text-amber-900 mb-4">Check Live Train Status</h2>
                <p className="text-amber-700 mb-6">
                  Want to know exactly where your train is? Check the real-time location and expected arrival time of any train in India.
                </p>
                <a 
                  href="https://trackmytrain.co.in/" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="inline-block rounded-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 px-6 py-3 text-white font-medium shadow-md transition-all duration-300"
                >
                  Track My Train
                  <ArrowRight size={16} className="inline ml-2" />
                </a>
              </div>
              <div className="md:w-1/2">
                <div className="relative rounded-xl overflow-hidden border-4 border-amber-100 shadow-xl">
                  <img 
                    src="https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=600&h=350&q=80" 
                    alt="Live Train Tracking" 
                    className="w-full h-auto transform hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-0 left-0 right-0 bottom-0 flex items-center justify-center bg-amber-900/30 hover:bg-amber-900/10 transition-colors">
                    <div className="w-16 h-16 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <Clock size={32} className="text-amber-600" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Demo Video Section */}
      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4 text-amber-900">See How It Works</h2>
          <p className="text-amber-700 mb-8 max-w-2xl mx-auto">
            Watch our quick tutorial on how to book tickets and use our services
          </p>
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl overflow-hidden shadow-lg border border-amber-200">
            <div className="relative pb-[56.25%] h-0 overflow-hidden">
              <iframe 
                className="absolute top-0 left-0 w-full h-full"
                src="https://www.youtube.com/embed/W_JcKjnQO_E" 
                title="RABUOD Booking Demonstration"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </div>
            <div className="p-4">
              <h3 className="text-xl font-semibold text-amber-900">RABUOD Booking Demonstration</h3>
              <p className="text-amber-700">
                Learn how to book tickets, check availability, and more
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Help & Support Section */}
      <section className="py-12 px-4 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-amber-900 mb-4">Need Help?</h2>
            <p className="text-amber-700 max-w-2xl mx-auto">
              Our customer support team is available 24/7 to assist you with any questions or concerns
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            <div className="bg-white rounded-xl p-6 shadow-md border border-amber-100 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-amber-100 flex items-center justify-center mb-4">
                <HelpCircle size={28} className="text-amber-600" />
              </div>
              <h3 className="text-lg font-semibold text-amber-900 mb-2">FAQs</h3>
              <p className="text-amber-700 mb-4">Find answers to commonly asked questions about our services</p>
              <Button variant="outline" className="w-full border-amber-200 text-amber-800">
                View FAQs
              </Button>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-md border border-amber-100 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-amber-100 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-7 h-7 text-amber-600">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-amber-900 mb-2">Email Support</h3>
              <p className="text-amber-700 mb-4">Send us your queries and we'll respond within 24 hours</p>
              <Button variant="outline" className="w-full border-amber-200 text-amber-800">
                Email Us
              </Button>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-md border border-amber-100 text-center">
              <div className="w-16 h-16 mx-auto rounded-full bg-amber-100 flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="w-7 h-7 text-amber-600">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-amber-900 mb-2">Call Center</h3>
              <p className="text-amber-700 mb-4">Talk to our representatives for immediate assistance</p>
              <Button variant="outline" className="w-full border-amber-200 text-amber-800">
                +91 123-456-7890
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
