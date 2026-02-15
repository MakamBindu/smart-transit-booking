
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CalendarIcon, ArrowRight, Bus, MapPin, Clock, Users } from 'lucide-react';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
import { Navbar } from '@/components/layout/Navbar';

const busStations = [
  { value: 'vijayawada', label: 'Vijayawada' },
  { value: 'hyderabad', label: 'Hyderabad' },
  { value: 'visakhapatnam', label: 'Visakhapatnam' },
  { value: 'tirupati', label: 'Tirupati' },
  { value: 'rajahmundry', label: 'Rajahmundry' },
  { value: 'kakinada', label: 'Kakinada' },
  { value: 'nellore', label: 'Nellore' },
  { value: 'guntur', label: 'Guntur' },
  { value: 'kurnool', label: 'Kurnool' },
  { value: 'anantapur', label: 'Anantapur' },
];

const busTypes = [
  { value: 'all', label: 'All Buses' },
  { value: 'ac', label: 'AC Buses' },
  { value: 'nonac', label: 'Non-AC Buses' },
  { value: 'sleeper', label: 'Sleeper' },
  { value: 'seater', label: 'Seater' },
];

// Mock data for demonstration
const mockBusResults = [
  {
    id: 'bus1',
    name: 'APSRTC Super Luxury',
    busNumber: 'AP-123',
    from: 'Vijayawada',
    to: 'Hyderabad',
    departureTime: '07:30',
    arrivalTime: '12:30',
    duration: '5h 0m',
    price: 450,
    busType: 'AC',
    availableSeats: 12,
    totalSeats: 25,
    amenities: ['Charging Point', 'Water Bottle', 'Blanket'],
  },
  {
    id: 'bus2',
    name: 'APSRTC Amaravati',
    busNumber: 'AP-456',
    from: 'Vijayawada',
    to: 'Hyderabad',
    departureTime: '09:00',
    arrivalTime: '14:30',
    duration: '5h 30m',
    price: 550,
    busType: 'AC Sleeper',
    availableSeats: 8,
    totalSeats: 30,
    amenities: ['Charging Point', 'Water Bottle', 'Blanket', 'Reading Light'],
  },
  {
    id: 'bus3',
    name: 'APSRTC Vennela',
    busNumber: 'AP-789',
    from: 'Vijayawada',
    to: 'Hyderabad',
    departureTime: '16:00',
    arrivalTime: '21:30',
    duration: '5h 30m',
    price: 600,
    busType: 'AC Sleeper',
    availableSeats: 15,
    totalSeats: 30,
    amenities: ['Charging Point', 'Water Bottle', 'Blanket', 'Reading Light'],
  },
];

const BusSearchPage = () => {
  const navigate = useNavigate();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [searchParams, setSearchParams] = useState({
    from: "vijayawada",
    to: "hyderabad",
    busType: "all"
  });
  const [searchResults, setSearchResults] = useState<typeof mockBusResults | null>(null);

  const handleInputChange = (field: string, value: string) => {
    setSearchParams(prev => ({ ...prev, [field]: value }));
  };

  const handleSearch = () => {
    // In a real app, this would be an API call
    setSearchResults(mockBusResults);
  };

  const handleBookBus = (busId: string) => {
    navigate(`/bus/booking/${busId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      <Navbar />
      
      <div className="pt-24 pb-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold mb-3 text-amber-900">Find Your Perfect Bus Journey</h1>
            <p className="text-lg text-amber-700 max-w-2xl mx-auto">
              Book bus tickets with ease for your next adventure. Comfortable rides with reliable schedules.
            </p>
          </div>
          
          {/* Search Form */}
          <div className="glass-card rounded-2xl overflow-hidden shadow-lg p-6 mb-8 border border-amber-200">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label htmlFor="from" className="font-medium text-amber-900">From</Label>
                <Select
                  value={searchParams.from}
                  onValueChange={(value) => handleInputChange('from', value)}
                >
                  <SelectTrigger id="from" className="w-full border-amber-200 focus:ring-amber-500">
                    <SelectValue placeholder="Select origin" />
                  </SelectTrigger>
                  <SelectContent>
                    {busStations.map((station) => (
                      <SelectItem key={station.value} value={station.value}>
                        {station.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="to" className="font-medium text-amber-900">To</Label>
                <Select
                  value={searchParams.to}
                  onValueChange={(value) => handleInputChange('to', value)}
                >
                  <SelectTrigger id="to" className="w-full border-amber-200 focus:ring-amber-500">
                    <SelectValue placeholder="Select destination" />
                  </SelectTrigger>
                  <SelectContent>
                    {busStations.map((station) => (
                      <SelectItem key={station.value} value={station.value}>
                        {station.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="date" className="font-medium text-amber-900">Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button
                      id="date"
                      variant="outline"
                      className={cn(
                        "w-full justify-start text-left font-normal border-amber-200",
                        !date && "text-muted-foreground"
                      )}
                    >
                      <CalendarIcon className="mr-2 h-4 w-4 text-amber-700" />
                      {date ? format(date, 'PPP') : <span>Pick a date</span>}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={date}
                      onSelect={setDate}
                      initialFocus
                      className="rounded-md border-amber-200"
                    />
                  </PopoverContent>
                </Popover>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="busType" className="font-medium text-amber-900">Bus Type</Label>
                <Select
                  value={searchParams.busType}
                  onValueChange={(value) => handleInputChange('busType', value)}
                >
                  <SelectTrigger id="busType" className="w-full border-amber-200 focus:ring-amber-500">
                    <SelectValue placeholder="Select bus type" />
                  </SelectTrigger>
                  <SelectContent>
                    {busTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            
            <div className="mt-6 flex justify-center">
              <Button 
                onClick={handleSearch}
                className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white px-8 py-6 rounded-xl font-medium text-lg shadow-md hover:shadow-lg transition-all duration-300"
              >
                Search Buses
                <ArrowRight size={18} className="ml-2" />
              </Button>
            </div>
          </div>
          
          {/* Search Results */}
          {searchResults && (
            <div className="space-y-6 animated-enter">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-semibold text-amber-900">
                  {searchResults.length} Buses Found
                </h2>
                <div className="flex items-center gap-2 text-amber-700 bg-amber-100 px-3 py-1.5 rounded-full text-sm">
                  <MapPin size={14} />
                  <span className="font-medium">{busStations.find(s => s.value === searchParams.from)?.label}</span>
                  <ArrowRight size={14} className="mx-1" />
                  <span className="font-medium">{busStations.find(s => s.value === searchParams.to)?.label}</span>
                  <span className="mx-1">•</span>
                  <CalendarIcon size={14} />
                  <span>{date ? format(date, 'dd MMM yyyy') : 'Today'}</span>
                </div>
              </div>
              
              {searchResults.map((bus) => (
                <Card key={bus.id} className="ticket-card hover:shadow-xl transition-all duration-300 overflow-hidden">
                  <CardContent className="p-0">
                    <div className="p-5">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center text-amber-700">
                            <Bus size={22} />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg text-amber-900">{bus.name}</h3>
                            <p className="text-sm text-amber-700">{bus.busType} • {bus.busNumber}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 bg-amber-100 px-3 py-1 rounded-full text-sm text-amber-700">
                          <Users size={14} />
                          <span>{bus.availableSeats} seats available</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-6">
                        <div className="md:col-span-4 flex flex-col">
                          <p className="text-2xl font-medium text-amber-900">{bus.departureTime}</p>
                          <p className="text-sm text-amber-700 flex items-center gap-1">
                            <MapPin size={12} />
                            {bus.from}
                          </p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {bus.amenities.slice(0, 2).map((amenity, idx) => (
                              <span key={idx} className="inline-flex text-xs bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full border border-amber-200">
                                {amenity}
                              </span>
                            ))}
                          </div>
                        </div>
                        
                        <div className="md:col-span-4 flex flex-col items-center justify-center">
                          <div className="relative w-full flex items-center justify-center">
                            <div className="absolute left-0 right-0 h-[1px] bg-amber-200"></div>
                            <div className="absolute left-[calc(50%-16px)] w-8 h-8 rounded-full bg-amber-100 flex items-center justify-center z-10 border border-amber-300">
                              <Clock size={14} className="text-amber-700" />
                            </div>
                          </div>
                          <p className="text-sm mt-4 text-amber-700 font-medium">{bus.duration}</p>
                        </div>
                        
                        <div className="md:col-span-4 flex flex-col text-right">
                          <p className="text-2xl font-medium text-amber-900">{bus.arrivalTime}</p>
                          <p className="text-sm text-amber-700 flex items-center gap-1 justify-end">
                            <MapPin size={12} />
                            {bus.to}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="p-4 border-t border-amber-200 flex flex-col sm:flex-row justify-between items-center gap-4 bg-gradient-to-r from-amber-50 to-orange-50">
                      <div className="flex items-center gap-2">
                        <span className="text-2xl font-semibold text-amber-900">₹{bus.price}</span>
                        <span className="text-sm text-amber-700">per person</span>
                      </div>
                      
                      <Button 
                        onClick={() => handleBookBus(bus.id)} 
                        className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-medium transition-all duration-300"
                      >
                        Book Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BusSearchPage;
