
import { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { PassengerForm } from '@/components/ui/PassengerForm';
import FadeIn from '@/components/animations/FadeIn';
import { 
  Train, 
  ArrowLeft, 
  Calendar, 
  Clock, 
  MapPin, 
  Users, 
  CreditCard, 
  Wallet, 
  ChevronRight,
  Receipt, 
  CheckCircle2, 
  Info
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

// Sample train data (in a real app, would be fetched based on the train ID)
const trainData = {
  id: 'train-001',
  name: 'Pacific Express',
  number: 'EX-1024',
  departureTime: '07:15 AM',
  arrivalTime: '11:45 AM',
  duration: '4h 30m',
  date: 'Mon, 15 Jul 2023',
  from: 'New York',
  to: 'Washington DC',
  price: 85,
  seats: {
    available: 42,
    total: 60,
  },
  platform: '3A',
  amenities: ['wifi', 'food', 'charging'],
  classes: ['economy', 'business', 'first'],
};

export default function BookingPage() {
  const { trainId } = useParams<{ trainId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { toast } = useToast();
  
  const [train, setTrain] = useState(trainData);
  const [selectedClass, setSelectedClass] = useState('economy');
  const [activeTab, setActiveTab] = useState('passengers');
  const [bookingData, setBookingData] = useState<any>({
    trainId,
    passengers: [],
    paymentMethod: 'card',
    totalAmount: 0,
  });
  const [isBookingComplete, setIsBookingComplete] = useState(false);
  const [ticketDetails, setTicketDetails] = useState<any>(null);
  
  // Parse the class from the URL query parameters
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const classParam = params.get('class');
    if (classParam && train.classes.includes(classParam)) {
      setSelectedClass(classParam);
    }
    
    // In a real app, we would fetch the train data based on the trainId
    // For demo purposes, we'll just use our hardcoded data
  }, [location.search, trainId]);
  
  const getClassPrice = (basePrice: number, trainClass: string) => {
    switch (trainClass) {
      case 'economy': return basePrice;
      case 'business': return basePrice * 1.5;
      case 'first': return basePrice * 2.2;
      case 'sleeper': return basePrice * 1.8;
      default: return basePrice;
    }
  };
  
  const handlePassengerSubmit = (passengers: any[]) => {
    // Calculate total amount
    const pricePerPassenger = getClassPrice(train.price, selectedClass);
    const totalAmount = pricePerPassenger * passengers.length;
    
    setBookingData(prev => ({
      ...prev,
      passengers,
      totalAmount,
    }));
    
    setActiveTab('payment');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  
  const handlePaymentSubmit = () => {
    // Simulate payment processing
    setTimeout(() => {
      const pnr = `PNR${Math.floor(1000000000 + Math.random() * 9000000000)}`;
      
      setTicketDetails({
        pnr,
        train,
        class: selectedClass,
        passengers: bookingData.passengers,
        totalAmount: bookingData.totalAmount,
        date: train.date,
        departureTime: train.departureTime,
        arrivalTime: train.arrivalTime,
        platform: train.platform,
      });
      
      setIsBookingComplete(true);
      setActiveTab('confirmation');
      
      toast({
        title: "Booking Successful!",
        description: `Your PNR number is ${pnr}`,
      });
      
      // Scroll to top
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };
  
  const goBack = () => {
    navigate(-1);
  };
  
  const viewAllBookings = () => {
    navigate('/profile');
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-24">
        <div className="container py-8">
          <FadeIn>
            <div className="flex items-center gap-2 mb-4">
              <Button variant="ghost" size="sm" className="gap-1" onClick={goBack}>
                <ArrowLeft size={16} />
                Back
              </Button>
              
              <div className="text-sm text-muted-foreground">
                {!isBookingComplete ? 'Booking Process' : 'Booking Complete'}
              </div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                {!isBookingComplete ? (
                  <Tabs 
                    value={activeTab} 
                    onValueChange={setActiveTab}
                    className="premium-card rounded-xl"
                  >
                    <TabsList className="grid w-full grid-cols-2 bg-muted/50 p-1 mb-6">
                      <TabsTrigger 
                        value="passengers"
                        disabled={activeTab === 'payment' || activeTab === 'confirmation'}
                        className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
                      >
                        Passenger Details
                      </TabsTrigger>
                      <TabsTrigger 
                        value="payment"
                        disabled={bookingData.passengers.length === 0 || activeTab === 'confirmation'}
                        className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
                      >
                        Payment
                      </TabsTrigger>
                    </TabsList>
                    
                    <div className="p-6">
                      <TabsContent value="passengers" className="mt-0">
                        <div className="mb-6">
                          <h2 className="text-xl font-semibold mb-1">Passenger Information</h2>
                          <p className="text-muted-foreground">Add details for all travelers</p>
                        </div>
                        
                        <PassengerForm onAddPassenger={handlePassengerSubmit} />
                      </TabsContent>
                      
                      <TabsContent value="payment" className="mt-0 space-y-6">
                        <div className="mb-6">
                          <h2 className="text-xl font-semibold mb-1">Payment Information</h2>
                          <p className="text-muted-foreground">Choose your payment method</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div 
                            className={cn(
                              "border rounded-xl p-4 cursor-pointer transition-all",
                              bookingData.paymentMethod === 'card' 
                                ? "border-rail-500 bg-rail-50" 
                                : "border-border hover:border-rail-300"
                            )}
                            onClick={() => setBookingData(prev => ({ ...prev, paymentMethod: 'card' }))}
                          >
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-full bg-rail-100 flex items-center justify-center text-rail-600 flex-shrink-0">
                                <CreditCard size={20} />
                              </div>
                              <div>
                                <h3 className="font-medium mb-1">Credit/Debit Card</h3>
                                <p className="text-sm text-muted-foreground">Pay securely with your card</p>
                              </div>
                            </div>
                          </div>
                          
                          <div 
                            className={cn(
                              "border rounded-xl p-4 cursor-pointer transition-all",
                              bookingData.paymentMethod === 'wallet' 
                                ? "border-rail-500 bg-rail-50" 
                                : "border-border hover:border-rail-300"
                            )}
                            onClick={() => setBookingData(prev => ({ ...prev, paymentMethod: 'wallet' }))}
                          >
                            <div className="flex items-start gap-3">
                              <div className="w-10 h-10 rounded-full bg-rail-100 flex items-center justify-center text-rail-600 flex-shrink-0">
                                <Wallet size={20} />
                              </div>
                              <div>
                                <h3 className="font-medium mb-1">Digital Wallet</h3>
                                <p className="text-sm text-muted-foreground">Pay using your digital wallet</p>
                              </div>
                            </div>
                          </div>
                        </div>
                        
                        {bookingData.paymentMethod === 'card' && (
                          <div className="premium-card rounded-xl p-5 space-y-4">
                            {/* This would be a real credit card form in a production app */}
                            <div className="space-y-2">
                              <label htmlFor="card-number" className="text-sm font-medium">Card Number</label>
                              <input 
                                type="text" 
                                id="card-number" 
                                className="w-full px-3 py-2 border border-border rounded-md" 
                                placeholder="1234 5678 9012 3456"
                              />
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <label htmlFor="expiry" className="text-sm font-medium">Expiry Date</label>
                                <input 
                                  type="text" 
                                  id="expiry" 
                                  className="w-full px-3 py-2 border border-border rounded-md" 
                                  placeholder="MM/YY"
                                />
                              </div>
                              
                              <div className="space-y-2">
                                <label htmlFor="cvv" className="text-sm font-medium">CVV</label>
                                <input 
                                  type="text" 
                                  id="cvv" 
                                  className="w-full px-3 py-2 border border-border rounded-md" 
                                  placeholder="123"
                                />
                              </div>
                            </div>
                            
                            <div className="space-y-2">
                              <label htmlFor="name" className="text-sm font-medium">Name on Card</label>
                              <input 
                                type="text" 
                                id="name" 
                                className="w-full px-3 py-2 border border-border rounded-md" 
                                placeholder="John Doe"
                              />
                            </div>
                          </div>
                        )}
                        
                        {bookingData.paymentMethod === 'wallet' && (
                          <div className="premium-card rounded-xl p-5 space-y-4">
                            <div className="space-y-2">
                              <label htmlFor="wallet-id" className="text-sm font-medium">Wallet ID</label>
                              <input 
                                type="text" 
                                id="wallet-id" 
                                className="w-full px-3 py-2 border border-border rounded-md" 
                                placeholder="Enter your wallet ID"
                              />
                            </div>
                            
                            <div className="space-y-2">
                              <label htmlFor="wallet-pin" className="text-sm font-medium">PIN</label>
                              <input 
                                type="password" 
                                id="wallet-pin" 
                                className="w-full px-3 py-2 border border-border rounded-md" 
                                placeholder="Enter PIN"
                              />
                            </div>
                          </div>
                        )}
                        
                        <div className="pt-4">
                          <Button 
                            className="w-full bg-gradient-to-r from-rail-500 to-rail-600 hover:from-rail-600 hover:to-rail-700"
                            onClick={handlePaymentSubmit}
                          >
                            Pay ${bookingData.totalAmount.toFixed(2)}
                          </Button>
                          
                          <p className="text-xs text-center text-muted-foreground mt-3">
                            By clicking, you agree to our Terms and Conditions and Privacy Policy
                          </p>
                        </div>
                      </TabsContent>
                    </div>
                  </Tabs>
                ) : (
                  <div className="premium-card rounded-xl p-6">
                    <div className="text-center mb-8">
                      <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-4">
                        <CheckCircle2 size={32} className="text-green-600" />
                      </div>
                      <h2 className="text-2xl font-semibold mb-2">Booking Confirmed!</h2>
                      <p className="text-muted-foreground">
                        Your booking has been confirmed. You'll receive an email confirmation shortly.
                      </p>
                    </div>
                    
                    <div className="ticket-card mb-6">
                      <div className="p-5">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <p className="text-xs text-muted-foreground mb-1">PNR Number</p>
                            <p className="font-semibold">{ticketDetails?.pnr}</p>
                          </div>
                          <Badge className="bg-green-100 text-green-800">Confirmed</Badge>
                        </div>
                        
                        <div className="mb-6">
                          <h3 className="font-semibold text-lg">{train.name}</h3>
                          <p className="text-sm text-muted-foreground">{train.number}</p>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                          <div className="md:col-span-4">
                            <p className="text-2xl font-medium">{train.departureTime}</p>
                            <div className="flex items-center gap-1 text-sm text-muted-foreground">
                              <MapPin size={14} />
                              <span>{train.from}</span>
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">Platform: {train.platform}</p>
                          </div>
                          
                          <div className="md:col-span-4 flex flex-col items-center justify-center">
                            <div className="relative w-full flex items-center justify-center">
                              <div className="absolute left-0 right-0 h-[1px] bg-foreground/20"></div>
                              <div className="absolute left-[calc(50%-12px)] w-6 h-6 rounded-full bg-muted flex items-center justify-center z-10">
                                <ChevronRight size={12} />
                              </div>
                            </div>
                            <p className="text-sm mt-2 text-muted-foreground flex items-center gap-1">
                              <Clock size={14} />
                              {train.duration}
                            </p>
                            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                              <Calendar size={12} />
                              {train.date}
                            </p>
                          </div>
                          
                          <div className="md:col-span-4 text-right">
                            <p className="text-2xl font-medium">{train.arrivalTime}</p>
                            <div className="flex items-center justify-end gap-1 text-sm text-muted-foreground">
                              <MapPin size={14} />
                              <span>{train.to}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="mt-6 pt-6 border-t border-border/50">
                          <div className="flex justify-between items-center">
                            <div className="flex items-center gap-2">
                              <Users size={16} className="text-rail-500" />
                              <span>{ticketDetails?.passengers.length} Passenger(s)</span>
                            </div>
                            <Badge variant="outline" className="capitalize">{selectedClass}</Badge>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mb-6">
                      <h3 className="font-semibold mb-4">Passenger Information</h3>
                      <div className="space-y-3">
                        {ticketDetails?.passengers.map((passenger: any, index: number) => (
                          <div key={index} className="flex justify-between p-3 bg-muted/30 rounded-lg">
                            <div>
                              <p className="font-medium">{passenger.name}</p>
                              <p className="text-sm text-muted-foreground">
                                {passenger.age} yrs • {passenger.gender}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm">Seat: <span className="font-medium">Not Assigned</span></p>
                              {passenger.berthPreference !== 'no-preference' && (
                                <p className="text-xs text-muted-foreground capitalize">
                                  {passenger.berthPreference.replace('-', ' ')} preferred
                                </p>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex justify-center gap-4">
                      <Button variant="outline" className="gap-2">
                        <Receipt size={16} />
                        Download Ticket
                      </Button>
                      <Button onClick={viewAllBookings} className="gap-2">
                        View All Bookings
                      </Button>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="lg:col-span-1">
                <div className="premium-card rounded-xl p-5 sticky top-24">
                  <h3 className="font-semibold mb-4">Booking Summary</h3>
                  
                  <div className="mb-4 pb-4 border-b border-border/50">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-rail-100 flex items-center justify-center text-rail-600">
                        <Train size={20} />
                      </div>
                      <div>
                        <h4 className="font-medium">{train.name}</h4>
                        <p className="text-sm text-muted-foreground">{train.number}</p>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <p className="text-muted-foreground">From</p>
                        <p className="font-medium">{train.from}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">To</p>
                        <p className="font-medium">{train.to}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Date</p>
                        <p className="font-medium">{train.date}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Class</p>
                        <p className="font-medium capitalize">{selectedClass}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mb-4 pb-4 border-b border-border/50">
                    <h4 className="font-medium mb-2">Price Details</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <p>Base Fare ({bookingData.passengers.length || 0} {(bookingData.passengers.length || 0) === 1 ? 'passenger' : 'passengers'})</p>
                        <p>${getClassPrice(train.price, selectedClass).toFixed(2)} × {bookingData.passengers.length || 0}</p>
                      </div>
                      <div className="flex justify-between">
                        <p>Taxes & Fees</p>
                        <p>Included</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center font-semibold">
                    <p>Total Amount</p>
                    <p className="text-xl">${bookingData.totalAmount.toFixed(2)}</p>
                  </div>
                  
                  {!isBookingComplete && activeTab === 'passengers' && (
                    <div className="mt-6 p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-start gap-2">
                      <Info size={16} className="text-amber-500 flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-amber-800">
                        Please complete passenger details to proceed to payment.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
