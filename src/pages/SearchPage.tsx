
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SearchForm } from '@/components/ui/SearchForm';
import { TrainCard } from '@/components/ui/TrainCard';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import FadeIn from '@/components/animations/FadeIn';
import { Filter, SlidersHorizontal, Check, Train, Calendar, Info } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

// Mock data for trains
const mockTrains = [
  {
    id: 'train-001',
    name: 'Godavari Express',
    number: '12727',
    departureTime: '07:15 AM',
    arrivalTime: '11:45 AM',
    duration: '4h 30m',
    date: 'Mon, 15 Jul 2023',
    from: 'Visakhapatnam',
    to: 'Hyderabad',
    price: 850,
    seats: {
      available: 42,
      total: 72,
    },
    amenities: ['wifi', 'food', 'charging'],
    classes: ['sl', '3a', '2a'],
  },
  {
    id: 'train-002',
    name: 'Simhapuri Express',
    number: '12708',
    departureTime: '09:30 AM',
    arrivalTime: '01:45 PM',
    duration: '4h 15m',
    date: 'Mon, 15 Jul 2023',
    from: 'Visakhapatnam',
    to: 'Hyderabad',
    price: 950,
    seats: {
      available: 18,
      total: 72,
    },
    amenities: ['wifi', 'food', 'beverages', 'charging'],
    classes: ['sl', '3a', '2a', '1a'],
  },
  {
    id: 'train-003',
    name: 'Andhra Pradesh Express',
    number: '12422',
    departureTime: '12:30 PM',
    arrivalTime: '04:50 PM',
    duration: '4h 20m',
    date: 'Mon, 15 Jul 2023',
    from: 'Visakhapatnam',
    to: 'Hyderabad',
    price: 780,
    seats: {
      available: 56,
      total: 72,
    },
    amenities: ['wifi', 'charging'],
    classes: ['sl', '3a'],
  },
  {
    id: 'train-004',
    name: 'Krishna Express',
    number: '18463',
    departureTime: '02:45 PM',
    arrivalTime: '07:10 PM',
    duration: '4h 25m',
    date: 'Mon, 15 Jul 2023',
    from: 'Visakhapatnam',
    to: 'Hyderabad',
    price: 820,
    seats: {
      available: 33,
      total: 72,
    },
    amenities: ['wifi', 'food', 'charging'],
    classes: ['sl', '3a', '2a'],
  },
  {
    id: 'train-005',
    name: 'Vizag-Secunderabad Express',
    number: '17015',
    departureTime: '05:30 PM',
    arrivalTime: '09:45 PM',
    duration: '4h 15m',
    date: 'Mon, 15 Jul 2023',
    from: 'Visakhapatnam',
    to: 'Hyderabad',
    price: 900,
    seats: {
      available: 25,
      total: 72,
    },
    amenities: ['wifi', 'food', 'beverages', 'charging'],
    classes: ['sl', '3a', '2a', '1a'],
  },
];

export default function SearchPage() {
  const location = useLocation();
  const [filters, setFilters] = useState({
    departureTime: 'any',
    trainClass: 'any',
    amenities: [] as string[],
  });
  const [visibleTrains, setVisibleTrains] = useState(mockTrains);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [searchParams, setSearchParams] = useState({
    from: '',
    to: '',
    date: new Date(),
    class: 'sl',
  });
  
  // Parse query params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const from = params.get('from') || '';
    const to = params.get('to') || '';
    const dateStr = params.get('date');
    const classType = params.get('class') || 'sl';
    
    setSearchParams({
      from,
      to,
      date: dateStr ? new Date(dateStr) : new Date(),
      class: classType,
    });
    
    setFilters(prev => ({
      ...prev,
      trainClass: classType !== 'any' ? classType : 'any',
    }));
    
    // In a real app, we would fetch trains based on these params
    // For now, we'll just use our mock data
    filterTrains();
  }, [location.search]);
  
  const toggleFilter = () => {
    setIsFilterOpen(!isFilterOpen);
  };
  
  const toggleAmenityFilter = (amenity: string) => {
    setFilters(prev => {
      const newAmenities = prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity];
      
      return { ...prev, amenities: newAmenities };
    });
  };
  
  const filterTrains = () => {
    let filteredTrains = [...mockTrains];
    
    // Filter by departure time
    if (filters.departureTime !== 'any') {
      filteredTrains = filteredTrains.filter(train => {
        const hour = parseInt(train.departureTime.split(':')[0]);
        const isPM = train.departureTime.includes('PM');
        const hour24 = isPM && hour !== 12 ? hour + 12 : hour;
        
        switch (filters.departureTime) {
          case 'morning':
            return hour24 >= 5 && hour24 < 12;
          case 'afternoon':
            return hour24 >= 12 && hour24 < 17;
          case 'evening':
            return hour24 >= 17 && hour24 < 21;
          case 'night':
            return hour24 >= 21 || hour24 < 5;
          default:
            return true;
        }
      });
    }
    
    // Filter by class
    if (filters.trainClass !== 'any') {
      filteredTrains = filteredTrains.filter(train => 
        train.classes.includes(filters.trainClass)
      );
    }
    
    // Filter by amenities
    if (filters.amenities.length > 0) {
      filteredTrains = filteredTrains.filter(train => 
        filters.amenities.every(amenity => train.amenities.includes(amenity))
      );
    }
    
    setVisibleTrains(filteredTrains);
  };
  
  useEffect(() => {
    filterTrains();
  }, [filters]);
  
  const handleSearch = (data: any) => {
    setSearchParams(data);
    // In a real app, we would fetch trains based on this data
    filterTrains();
  };
  
  const getLocationLabel = (code: string) => {
    const locations: Record<string, string> = {
      'visakhapatnam': 'Visakhapatnam (VSKP)',
      'vijayawada': 'Vijayawada (BZA)',
      'hyderabad': 'Hyderabad (HYD)',
      'tirupati': 'Tirupati (TPTY)',
      'rajahmundry': 'Rajahmundry (RJY)',
      'kakinada': 'Kakinada (CCT)',
      'nellore': 'Nellore (NLR)',
      'guntur': 'Guntur (GNT)',
      'chennai': 'Chennai (MAS)',
      'bangalore': 'Bangalore (SBC)'
    };
    
    return locations[code] || code;
  };
  
  const getClassLabel = (code: string) => {
    const classes: Record<string, string> = {
      'sl': 'Sleeper (SL)',
      '3a': '3-Tier AC (3A)',
      '2a': '2-Tier AC (2A)',
      '1a': '1st Class AC (1A)',
      'cc': 'Chair Car (CC)',
      'ec': 'Executive Chair Car (EC)',
      'gs': 'General Seating (GS)'
    };
    
    return classes[code] || code;
  };
  
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      
      <main className="flex-1 pt-24">
        <div className="container py-8">
          <FadeIn>
            <h1 className="text-2xl font-bold mb-6">Find Trains</h1>
            <SearchForm isHorizontal onSearch={handleSearch} />
            
            <div className="mt-8 flex flex-col lg:flex-row gap-6">
              {/* Filters Sidebar */}
              <div className="lg:w-64 flex-shrink-0">
                <div className="bg-white shadow-sm rounded-xl border border-border p-4 sticky top-24">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="font-semibold flex items-center">
                      <Filter size={18} className="mr-2" />
                      Filters
                    </h2>
                    <Button variant="link" size="sm" className="text-muted-foreground p-0" onClick={() => {
                      setFilters({
                        departureTime: 'any',
                        trainClass: 'any',
                        amenities: [],
                      });
                    }}>
                      Reset
                    </Button>
                  </div>
                  
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-sm font-medium mb-3">Departure Time</h3>
                      <div className="space-y-2">
                        {[
                          { id: 'any', label: 'Any Time' },
                          { id: 'morning', label: 'Morning (5:00 AM - 11:59 AM)' },
                          { id: 'afternoon', label: 'Afternoon (12:00 PM - 4:59 PM)' },
                          { id: 'evening', label: 'Evening (5:00 PM - 8:59 PM)' },
                          { id: 'night', label: 'Night (9:00 PM - 4:59 AM)' },
                        ].map((time) => (
                          <div 
                            key={time.id}
                            className={cn(
                              "flex items-center px-3 py-1.5 rounded-md cursor-pointer transition-colors text-sm",
                              filters.departureTime === time.id 
                                ? "bg-rail-100 text-rail-800" 
                                : "text-foreground/80 hover:bg-muted"
                            )}
                            onClick={() => setFilters(prev => ({ ...prev, departureTime: time.id }))}
                          >
                            {filters.departureTime === time.id && (
                              <Check size={14} className="mr-2 text-rail-600" />
                            )}
                            <span className={filters.departureTime === time.id ? "ml-0" : "ml-4"}>
                              {time.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-sm font-medium mb-3">Train Class</h3>
                      <div className="space-y-2">
                        {[
                          { id: 'any', label: 'Any Class' },
                          { id: 'sl', label: 'Sleeper (SL)' },
                          { id: '3a', label: '3-Tier AC (3A)' },
                          { id: '2a', label: '2-Tier AC (2A)' },
                          { id: '1a', label: '1st Class AC (1A)' },
                        ].map((cls) => (
                          <div 
                            key={cls.id}
                            className={cn(
                              "flex items-center px-3 py-1.5 rounded-md cursor-pointer transition-colors text-sm",
                              filters.trainClass === cls.id 
                                ? "bg-rail-100 text-rail-800" 
                                : "text-foreground/80 hover:bg-muted"
                            )}
                            onClick={() => setFilters(prev => ({ ...prev, trainClass: cls.id }))}
                          >
                            {filters.trainClass === cls.id && (
                              <Check size={14} className="mr-2 text-rail-600" />
                            )}
                            <span className={filters.trainClass === cls.id ? "ml-0" : "ml-4"}>
                              {cls.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h3 className="text-sm font-medium mb-3">Amenities</h3>
                      <div className="space-y-2">
                        {[
                          { id: 'wifi', label: 'WiFi' },
                          { id: 'food', label: 'Food' },
                          { id: 'beverages', label: 'Beverages' },
                          { id: 'charging', label: 'Charging Ports' },
                        ].map((amenity) => (
                          <div 
                            key={amenity.id}
                            className={cn(
                              "flex items-center px-3 py-1.5 rounded-md cursor-pointer transition-colors text-sm",
                              filters.amenities.includes(amenity.id) 
                                ? "bg-rail-100 text-rail-800" 
                                : "text-foreground/80 hover:bg-muted"
                            )}
                            onClick={() => toggleAmenityFilter(amenity.id)}
                          >
                            {filters.amenities.includes(amenity.id) && (
                              <Check size={14} className="mr-2 text-rail-600" />
                            )}
                            <span className={filters.amenities.includes(amenity.id) ? "ml-0" : "ml-4"}>
                              {amenity.label}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Results */}
              <div className="flex-1">
                <div className="bg-white shadow-sm rounded-xl border border-border p-4 mb-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant="outline" className="bg-rail-100 text-rail-800 border-rail-200">
                          <Calendar size={14} className="mr-1" />
                          {searchParams.date ? format(searchParams.date, 'EEE, d MMM yyyy') : 'Select date'}
                        </Badge>
                        
                        <Badge variant="outline" className="capitalize">
                          <Train size={14} className="mr-1" />
                          {getClassLabel(searchParams.class)}
                        </Badge>
                      </div>
                      
                      <h2 className="text-lg font-semibold">
                        {searchParams.from && searchParams.to
                          ? `${getLocationLabel(searchParams.from)} → ${getLocationLabel(searchParams.to)}`
                          : 'All Routes'
                        }
                      </h2>
                      <p className="text-sm text-muted-foreground">
                        {visibleTrains.length} trains found
                      </p>
                    </div>
                    
                    <div className="lg:hidden">
                      <Button 
                        variant="outline" 
                        onClick={toggleFilter}
                        className="flex items-center gap-2"
                      >
                        <SlidersHorizontal size={16} />
                        Filters
                      </Button>
                    </div>
                  </div>
                </div>
                
                {/* Mobile Filters */}
                {isFilterOpen && (
                  <div className="lg:hidden bg-white shadow-sm rounded-xl border border-border p-4 mb-6">
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-sm font-medium mb-3">Departure Time</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {[
                            { id: 'any', label: 'Any Time' },
                            { id: 'morning', label: 'Morning' },
                            { id: 'afternoon', label: 'Afternoon' },
                            { id: 'evening', label: 'Evening' },
                            { id: 'night', label: 'Night' },
                          ].map((time) => (
                            <div 
                              key={time.id}
                              className={cn(
                                "py-1.5 px-3 text-center rounded-md cursor-pointer transition-colors text-sm",
                                filters.departureTime === time.id 
                                  ? "bg-rail-100 text-rail-800" 
                                  : "bg-secondary text-foreground/80 hover:bg-secondary/80"
                              )}
                              onClick={() => setFilters(prev => ({ ...prev, departureTime: time.id }))}
                            >
                              {time.label}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-medium mb-3">Train Class</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                          {[
                            { id: 'any', label: 'Any Class' },
                            { id: 'sl', label: 'Sleeper (SL)' },
                            { id: '3a', label: '3AC' },
                            { id: '2a', label: '2AC' },
                            { id: '1a', label: '1AC' },
                          ].map((cls) => (
                            <div 
                              key={cls.id}
                              className={cn(
                                "py-1.5 px-3 text-center rounded-md cursor-pointer transition-colors text-sm",
                                filters.trainClass === cls.id 
                                  ? "bg-rail-100 text-rail-800" 
                                  : "bg-secondary text-foreground/80 hover:bg-secondary/80"
                              )}
                              onClick={() => setFilters(prev => ({ ...prev, trainClass: cls.id }))}
                            >
                              {cls.label}
                            </div>
                          ))}
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-sm font-medium mb-3">Amenities</h3>
                        <div className="grid grid-cols-2 gap-2">
                          {[
                            { id: 'wifi', label: 'WiFi' },
                            { id: 'food', label: 'Food' },
                            { id: 'beverages', label: 'Beverages' },
                            { id: 'charging', label: 'Charging Ports' },
                          ].map((amenity) => (
                            <div 
                              key={amenity.id}
                              className={cn(
                                "py-1.5 px-3 text-center rounded-md cursor-pointer transition-colors text-sm",
                                filters.amenities.includes(amenity.id) 
                                  ? "bg-rail-100 text-rail-800" 
                                  : "bg-secondary text-foreground/80 hover:bg-secondary/80"
                              )}
                              onClick={() => toggleAmenityFilter(amenity.id)}
                            >
                              {amenity.label}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                
                {visibleTrains.length > 0 ? (
                  <div className="space-y-4">
                    {visibleTrains.map((train, index) => (
                      <FadeIn key={train.id} delay={index * 100}>
                        <TrainCard train={train} selectedClass={searchParams.class} />
                      </FadeIn>
                    ))}
                  </div>
                ) : (
                  <div className="bg-white shadow-sm rounded-xl border border-border p-8 text-center">
                    <div className="max-w-md mx-auto">
                      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-secondary flex items-center justify-center">
                        <Info size={24} className="text-muted-foreground" />
                      </div>
                      <h3 className="text-lg font-semibold mb-2">No Trains Found</h3>
                      <p className="text-muted-foreground mb-6">
                        We couldn't find any trains matching your search criteria. Try adjusting your filters or search for a different route.
                      </p>
                      <Button onClick={() => {
                        setFilters({
                          departureTime: 'any',
                          trainClass: 'any',
                          amenities: [],
                        });
                      }}>
                        Reset Filters
                      </Button>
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
