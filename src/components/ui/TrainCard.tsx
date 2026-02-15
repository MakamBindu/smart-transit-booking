
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Train, 
  Clock, 
  Calendar, 
  ArrowRight, 
  DollarSign, 
  Wifi, 
  Coffee, 
  Utensils, 
  ChevronDown, 
  ChevronUp,
  BatteryCharging
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface TrainCardProps {
  train: {
    id: string;
    name: string;
    number: string;
    departureTime: string;
    arrivalTime: string;
    duration: string;
    date: string;
    from: string;
    to: string;
    price: number;
    seats: {
      available: number;
      total: number;
    };
    amenities: string[];
    classes: string[];
  };
  selectedClass?: string;
}

export function TrainCard({ train, selectedClass = 'sl' }: TrainCardProps) {
  const [expanded, setExpanded] = useState(false);
  const hasAmenities = train.amenities && train.amenities.length > 0;
  
  const getAmenityIcon = (amenity: string) => {
    switch (amenity) {
      case 'wifi': return <Wifi size={16} />;
      case 'food': return <Utensils size={16} />;
      case 'beverages': return <Coffee size={16} />;
      case 'charging': return <BatteryCharging size={16} />;
      default: return null;
    }
  };
  
  const getClassPrice = (basePrice: number, trainClass: string) => {
    switch (trainClass) {
      case 'sl': return basePrice;
      case '3a': return basePrice * 1.5;
      case '2a': return basePrice * 2.2;
      case '1a': return basePrice * 3;
      case 'cc': return basePrice * 1.2;
      case 'ec': return basePrice * 2.5;
      case 'gs': return basePrice * 0.6;
      default: return basePrice;
    }
  };
  
  const getClassLabel = (trainClass: string) => {
    switch (trainClass) {
      case 'sl': return 'Sleeper';
      case '3a': return '3AC';
      case '2a': return '2AC';
      case '1a': return '1AC';
      case 'cc': return 'Chair Car';
      case 'ec': return 'Exec. Chair';
      case 'gs': return 'General';
      default: return trainClass;
    }
  };
  
  const displayPrice = getClassPrice(train.price, selectedClass);
  
  return (
    <div className="premium-card rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg">
      <div className="p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-rail-100 flex items-center justify-center text-rail-700">
              <Train size={18} />
            </div>
            <div>
              <h3 className="font-semibold text-lg">{train.name}</h3>
              <p className="text-sm text-muted-foreground">{train.number}</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            {train.classes.map((cls) => (
              <Badge 
                key={cls} 
                variant={cls === selectedClass ? "default" : "outline"}
                className={cn(
                  "capitalize",
                  cls === selectedClass ? "bg-rail-100 text-rail-800 hover:bg-rail-200" : ""
                )}
              >
                {getClassLabel(cls)}
              </Badge>
            ))}
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 mt-6">
          <div className="md:col-span-4 flex flex-col">
            <p className="text-2xl font-medium">{train.departureTime}</p>
            <p className="text-sm text-muted-foreground">{train.from}</p>
          </div>
          
          <div className="md:col-span-4 flex flex-col items-center justify-center">
            <div className="relative w-full flex items-center justify-center">
              <div className="absolute left-0 right-0 h-[1px] bg-foreground/20"></div>
              <div className="absolute left-[calc(50%-12px)] w-6 h-6 rounded-full bg-muted flex items-center justify-center z-10">
                <ArrowRight size={12} />
              </div>
            </div>
            <p className="text-sm mt-2 font-medium text-muted-foreground flex items-center gap-1">
              <Clock size={14} />
              {train.duration}
            </p>
            <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
              <Calendar size={12} />
              {train.date}
            </p>
          </div>
          
          <div className="md:col-span-4 flex flex-col text-right">
            <p className="text-2xl font-medium">{train.arrivalTime}</p>
            <p className="text-sm text-muted-foreground">{train.to}</p>
          </div>
        </div>
      </div>
      
      <div className={cn(
        "overflow-hidden transition-all duration-300",
        expanded ? "max-h-72" : "max-h-0"
      )}>
        <div className="p-4 border-t border-border/50 bg-secondary/30">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <h4 className="text-sm font-medium text-foreground/70 mb-2">Amenities</h4>
              <div className="flex flex-wrap gap-3">
                {hasAmenities ? (
                  train.amenities.map((amenity, index) => (
                    <Badge key={index} variant="outline" className="flex items-center gap-1 py-1">
                      {getAmenityIcon(amenity)}
                      <span className="capitalize">{amenity}</span>
                    </Badge>
                  ))
                ) : (
                  <p className="text-sm text-muted-foreground">No amenities information available</p>
                )}
              </div>
            </div>
            
            <div>
              <h4 className="text-sm font-medium text-foreground/70 mb-2">Availability</h4>
              <p className="text-sm">
                <span className="font-medium">{train.seats.available}</span> 
                <span className="text-muted-foreground"> seats available out of </span>
                <span className="font-medium">{train.seats.total}</span>
              </p>
              
              <div className="mt-3 h-2 bg-muted rounded-full overflow-hidden">
                <div 
                  className="h-full bg-rail-500 rounded-full"
                  style={{ width: `${(train.seats.available / train.seats.total) * 100}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="p-4 border-t border-border/50 flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <span className="text-xl font-semibold">₹{displayPrice.toFixed(0)}</span>
          <span className="text-sm text-muted-foreground">per person</span>
        </div>
        
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => setExpanded(!expanded)}
            className="flex-1 sm:flex-initial"
          >
            {expanded ? (
              <>
                <ChevronUp size={16} className="mr-1" />
                Less Details
              </>
            ) : (
              <>
                <ChevronDown size={16} className="mr-1" />
                More Details
              </>
            )}
          </Button>
          
          <Link to={`/booking/${train.id}?class=${selectedClass}`} className="flex-1 sm:flex-initial">
            <Button className="w-full bg-gradient-to-r from-rail-500 to-rail-600 hover:from-rail-600 hover:to-rail-700">
              Book Now
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default TrainCard;
