
import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { TicketCard } from '@/components/ui/TicketCard';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import FadeIn from '@/components/animations/FadeIn';
import { 
  User, 
  Clock, 
  CheckCircle2, 
  History, 
  CalendarDays, 
  Search, 
  Info, 
  Train, 
  Bus, 
  Badge, 
  CreditCard, 
  MapPin, 
  Phone, 
  Mail, 
  Utensils, 
  Ticket 
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';

// Extended ticket type to support both train and bus tickets
interface BaseTicket {
  id: string;
  pnr: string;
  from: string;
  to: string;
  departureDate: string;
  departureTime: string;
  arrivalTime: string;
  passengers: number;
  status: string;
  class: string;
}

interface TrainTicket extends BaseTicket {
  type?: 'train';
  trainName: string;
  trainNumber: string;
}

interface BusTicket extends BaseTicket {
  type: 'bus';
  busName: string;
  busNumber: string;
}

type TicketType = TrainTicket | BusTicket;

// Sample ticket data
const upcomingTickets: TicketType[] = [
  {
    id: 'ticket-001',
    pnr: '2457981354',
    trainName: 'Pacific Express',
    trainNumber: 'EX-1024',
    from: 'New York',
    to: 'Washington DC',
    departureDate: 'Mon, 15 Jul 2023',
    departureTime: '07:15 AM',
    arrivalTime: '11:45 AM',
    passengers: 1,
    status: 'confirmed',
    class: 'economy',
  },
  {
    id: 'ticket-002',
    pnr: '1078563429',
    trainName: 'Coastal Voyager',
    trainNumber: 'CV-3561',
    from: 'Boston',
    to: 'New York',
    departureDate: 'Fri, 28 Jul 2023',
    departureTime: '09:30 AM',
    arrivalTime: '01:45 PM',
    passengers: 2,
    status: 'confirmed',
    class: 'business',
  },
  {
    id: 'bus-ticket-001',
    pnr: '8765432198',
    busName: 'APX Travels',
    busNumber: 'APX-2341',
    from: 'Vijayawada',
    to: 'Hyderabad',
    departureDate: 'Sat, 20 Jul 2023',
    departureTime: '10:00 PM',
    arrivalTime: '06:00 AM',
    passengers: 1,
    status: 'confirmed',
    class: 'sleeper',
    type: 'bus'
  },
];

const completedTickets: TicketType[] = [
  {
    id: 'ticket-003',
    pnr: '7854269013',
    trainName: 'Capital Limited',
    trainNumber: 'CL-2045',
    from: 'Washington DC',
    to: 'Chicago',
    departureDate: 'Wed, 5 Jun 2023',
    departureTime: '12:30 PM',
    arrivalTime: '04:50 PM',
    passengers: 1,
    status: 'confirmed',
    class: 'first',
  },
  {
    id: 'ticket-004',
    pnr: '5421987063',
    trainName: 'Northeast Regional',
    trainNumber: 'NR-8723',
    from: 'New York',
    to: 'Boston',
    departureDate: 'Tue, 23 May 2023',
    departureTime: '02:45 PM',
    arrivalTime: '07:10 PM',
    passengers: 3,
    status: 'confirmed',
    class: 'economy',
  },
  {
    id: 'bus-ticket-002',
    pnr: '6547891234',
    busName: 'Andhra Pradesh Express',
    busNumber: 'APE-789',
    from: 'Hyderabad',
    to: 'Tirupati',
    departureDate: 'Fri, 10 May 2023',
    departureTime: '09:30 PM',
    arrivalTime: '07:45 AM',
    passengers: 2,
    status: 'completed',
    class: 'ac',
    type: 'bus'
  },
];

export default function ProfilePage() {
  const { toast } = useToast();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('upcoming');
  const [pnrInput, setPnrInput] = useState('');
  const [showPnrResult, setShowPnrResult] = useState(false);
  const [activeSection, setActiveSection] = useState('trips');
  const [profileData, setProfileData] = useState({
    name: 'Rahul Sharma',
    email: 'rahul.sharma@example.com',
    phone: '+91 98765 43210',
    gender: 'male',
    dob: '1992-05-20',
    address: '123 Gandhi Road, Vijayawada, Andhra Pradesh 520001',
  });
  
  const handlePnrCheck = () => {
    if (!pnrInput || pnrInput.length < 10) {
      toast({
        title: "Invalid PNR",
        description: "Please enter a valid PNR number",
        variant: "destructive",
      });
      return;
    }
    
    setShowPnrResult(true);
    
    // Mock API call delay
    setTimeout(() => {
      toast({
        title: "PNR Status Retrieved",
        description: "Your booking status has been updated",
      });
    }, 500);
  };
  
  const handleProfileChange = (field: string, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };
  
  const saveProfile = () => {
    toast({
      title: "Profile Updated",
      description: "Your profile has been successfully updated",
    });
  };
  
  const handleViewTicket = (ticketId: string) => {
    // In a real app, this would navigate to a detailed ticket view
    toast({
      title: "Ticket Details",
      description: `Viewing details for ticket ${ticketId}`,
    });
  };
  
  // Update the TicketCard component interface to handle both train and bus tickets
  const renderTicketCard = (ticket: TicketType) => {
    // Create a compatible ticket object based on the type
    const ticketData = ticket.type === 'bus' 
      ? { 
          ...ticket,
          trainName: ticket.busName, // Map busName to trainName for compatibility
          trainNumber: ticket.busNumber // Map busNumber to trainNumber for compatibility
        }
      : ticket;
      
    return (
      <div key={ticket.id} className="relative">
        {ticket.type === 'bus' && (
          <div className="absolute top-4 right-4 bg-amber-100 rounded-full px-2 py-1 text-xs text-amber-800 z-10 flex items-center">
            <Bus size={12} className="mr-1" />
            Bus
          </div>
        )}
        <TicketCard 
          ticket={ticketData} 
          onClick={() => handleViewTicket(ticket.id)}
        />
      </div>
    );
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-24">
        <div className="container py-8">
          <FadeIn>
            <div className="flex items-center justify-between mb-6">
              <h1 className="text-2xl md:text-3xl font-bold text-amber-900">My Profile</h1>
              
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className={cn("border-amber-200", activeSection === 'trips' && "bg-amber-50")}
                  onClick={() => setActiveSection('trips')}
                >
                  <Ticket size={18} className="mr-2 text-amber-600" />
                  My Tickets
                </Button>
                <Button 
                  variant="outline" 
                  className={cn("border-amber-200", activeSection === 'profile' && "bg-amber-50")}
                  onClick={() => setActiveSection('profile')}
                >
                  <User size={18} className="mr-2 text-amber-600" />
                  Edit Profile
                </Button>
              </div>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8 mb-8">
              <div className="md:w-1/3">
                <div className="premium-card rounded-xl p-6 text-center">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-amber-100 to-orange-100 border-4 border-amber-200 flex items-center justify-center mb-4">
                    <User size={32} className="text-amber-600" />
                  </div>
                  <h2 className="text-xl font-semibold mb-1">{profileData.name}</h2>
                  <div className="flex items-center justify-center gap-2 text-amber-700 mb-4">
                    <Mail size={14} />
                    <p className="text-sm">{profileData.email}</p>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="bg-amber-50 rounded-lg p-3">
                      <div className="flex justify-center items-center mb-1">
                        <Train size={16} className="text-amber-700 mr-1" />
                        <Clock size={16} className="text-amber-700" />
                      </div>
                      <p className="text-muted-foreground mb-1 text-xs">Upcoming Trips</p>
                      <p className="text-xl font-semibold">{upcomingTickets.length}</p>
                    </div>
                    <div className="bg-amber-50 rounded-lg p-3">
                      <div className="flex justify-center items-center mb-1">
                        <History size={16} className="text-amber-700" />
                      </div>
                      <p className="text-muted-foreground mb-1 text-xs">Completed</p>
                      <p className="text-xl font-semibold">{completedTickets.length}</p>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-amber-100">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center">
                        <Badge size={14} className="text-amber-700 mr-2" />
                        <span className="text-sm text-amber-800">RABUOD Member</span>
                      </div>
                      <span className="text-xs bg-amber-100 px-2 py-1 rounded-full text-amber-800">Gold</span>
                    </div>
                    <div className="h-2 bg-amber-100 rounded-full overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-amber-400 to-amber-600 rounded-full" style={{ width: '75%' }}></div>
                    </div>
                    <p className="text-xs text-amber-700 mt-1">75 points to Platinum</p>
                  </div>
                </div>
                
                <div className="premium-card rounded-xl p-6 mt-4">
                  <h3 className="text-lg font-semibold mb-4 text-amber-900">Quick Links</h3>
                  <div className="space-y-2">
                    <Link to="/search" className="flex items-center p-2 hover:bg-amber-50 rounded-lg transition-colors">
                      <Train size={18} className="text-amber-600 mr-3" />
                      <span className="text-amber-800">Book Train Tickets</span>
                    </Link>
                    <Link to="/bus/search" className="flex items-center p-2 hover:bg-amber-50 rounded-lg transition-colors">
                      <Bus size={18} className="text-amber-600 mr-3" />
                      <span className="text-amber-800">Book Bus Tickets</span>
                    </Link>
                    <a 
                      href="https://trackmytrain.co.in/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center p-2 hover:bg-amber-50 rounded-lg transition-colors"
                    >
                      <Clock size={18} className="text-amber-600 mr-3" />
                      <span className="text-amber-800">Check Live Train Status</span>
                    </a>
                    <Link to="/food" className="flex items-center p-2 hover:bg-amber-50 rounded-lg transition-colors">
                      <Utensils size={18} className="text-amber-600 mr-3" />
                      <span className="text-amber-800">Order Food</span>
                    </Link>
                  </div>
                </div>
              </div>
              
              <div className="md:w-2/3">
                <div className="premium-card rounded-xl p-6">
                  <h2 className="text-xl font-semibold mb-6">Check PNR Status</h2>
                  
                  <div className="flex gap-3">
                    <Input 
                      placeholder="Enter PNR Number" 
                      value={pnrInput}
                      onChange={(e) => setPnrInput(e.target.value)}
                      className="flex-1"
                    />
                    <Button onClick={handlePnrCheck} className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600">
                      <Search size={16} className="mr-2" />
                      Check Status
                    </Button>
                  </div>
                  
                  {showPnrResult && (
                    <div className="mt-6 border border-amber-200 rounded-lg p-4 bg-amber-50/50">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                          <CheckCircle2 size={20} className="text-green-600" />
                        </div>
                        <div>
                          <h3 className="font-semibold mb-1">PNR: {pnrInput}</h3>
                          <p className="text-sm text-muted-foreground mb-2">
                            Pacific Express (EX-1024) • New York to Washington DC
                          </p>
                          
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                            <div>
                              <p className="text-muted-foreground">Date</p>
                              <p className="font-medium">Mon, 15 Jul 2023</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Departure</p>
                              <p className="font-medium">07:15 AM</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Status</p>
                              <p className="font-medium text-green-600">Confirmed</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Class</p>
                              <p className="font-medium">Economy</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
                
                {activeSection === 'trips' && (
                  <div className="mt-6">
                    <Tabs value={activeTab} onValueChange={setActiveTab} className="premium-card rounded-xl">
                      <TabsList className="grid w-full grid-cols-2 bg-muted/50 p-1 mb-6">
                        <TabsTrigger 
                          value="upcoming"
                          className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
                        >
                          <Clock size={16} className="mr-2" />
                          Upcoming Trips
                        </TabsTrigger>
                        <TabsTrigger 
                          value="completed"
                          className="data-[state=active]:bg-white data-[state=active]:shadow-sm"
                        >
                          <History size={16} className="mr-2" />
                          Trip History
                        </TabsTrigger>
                      </TabsList>
                      
                      <div className="p-6">
                        <TabsContent value="upcoming" className="mt-0 space-y-4">
                          {upcomingTickets.length > 0 ? (
                            upcomingTickets.map(ticket => renderTicketCard(ticket))
                          ) : (
                            <div className="text-center py-8">
                              <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center mb-4">
                                <CalendarDays size={24} className="text-muted-foreground" />
                              </div>
                              <h3 className="text-lg font-semibold mb-2">No Upcoming Trips</h3>
                              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                                You don't have any upcoming trips. Start planning your next journey today!
                              </p>
                              <div className="flex justify-center gap-3">
                                <Button onClick={() => navigate('/search')}>Book a Train</Button>
                                <Button onClick={() => navigate('/bus/search')} variant="outline">Book a Bus</Button>
                              </div>
                            </div>
                          )}
                        </TabsContent>
                        
                        <TabsContent value="completed" className="mt-0 space-y-4">
                          {completedTickets.length > 0 ? (
                            completedTickets.map(ticket => renderTicketCard(ticket))
                          ) : (
                            <div className="text-center py-8">
                              <div className="w-16 h-16 mx-auto rounded-full bg-muted flex items-center justify-center mb-4">
                                <History size={24} className="text-muted-foreground" />
                              </div>
                              <h3 className="text-lg font-semibold mb-2">No Trip History</h3>
                              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                                You haven't completed any trips yet. Start your journey with us!
                              </p>
                              <div className="flex justify-center gap-3">
                                <Button onClick={() => navigate('/search')}>Book a Train</Button>
                                <Button onClick={() => navigate('/bus/search')} variant="outline">Book a Bus</Button>
                              </div>
                            </div>
                          )}
                        </TabsContent>
                      </div>
                    </Tabs>
                  </div>
                )}
                
                {activeSection === 'profile' && (
                  <div className="mt-6 premium-card rounded-xl p-6">
                    <h2 className="text-xl font-semibold mb-6">Profile Settings</h2>
                    
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name</Label>
                          <Input 
                            id="name" 
                            value={profileData.name}
                            onChange={(e) => handleProfileChange('name', e.target.value)}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address</Label>
                          <Input 
                            id="email" 
                            type="email" 
                            value={profileData.email}
                            onChange={(e) => handleProfileChange('email', e.target.value)}
                          />
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input 
                            id="phone" 
                            value={profileData.phone}
                            onChange={(e) => handleProfileChange('phone', e.target.value)}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="dob">Date of Birth</Label>
                          <Input 
                            id="dob" 
                            type="date" 
                            value={profileData.dob}
                            onChange={(e) => handleProfileChange('dob', e.target.value)}
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Gender</Label>
                        <RadioGroup 
                          value={profileData.gender}
                          onValueChange={(value) => handleProfileChange('gender', value)}
                          className="flex space-x-4"
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="male" id="male" />
                            <Label htmlFor="male" className="cursor-pointer">Male</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="female" id="female" />
                            <Label htmlFor="female" className="cursor-pointer">Female</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="other" id="other" />
                            <Label htmlFor="other" className="cursor-pointer">Other</Label>
                          </div>
                        </RadioGroup>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="address">Address</Label>
                        <Input 
                          id="address" 
                          value={profileData.address}
                          onChange={(e) => handleProfileChange('address', e.target.value)}
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                        <div className="flex items-center gap-2">
                          <CreditCard size={20} className="text-amber-600" />
                          <div>
                            <p className="text-sm font-medium">Payment Methods</p>
                            <p className="text-xs text-muted-foreground">Add or manage your payment methods</p>
                          </div>
                        </div>
                        <Button variant="outline" className="border-amber-200">
                          Manage Payment Methods
                        </Button>
                      </div>
                      
                      <div className="pt-2">
                        <Button 
                          className="w-full bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600"
                          onClick={saveProfile}
                        >
                          Save Changes
                        </Button>
                      </div>
                      
                      <div className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg flex items-start gap-2">
                        <Info size={16} className="text-yellow-500 flex-shrink-0 mt-0.5" />
                        <p className="text-xs text-yellow-800">
                          Keep your profile updated to receive important notifications about your bookings.
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </FadeIn>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
