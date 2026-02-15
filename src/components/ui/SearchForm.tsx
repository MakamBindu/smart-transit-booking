
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { CalendarIcon, ArrowRight, RefreshCw } from 'lucide-react';
import { format } from 'date-fns';

const stations = [
  { value: 'visakhapatnam', label: 'Visakhapatnam (VSKP)' },
  { value: 'vijayawada', label: 'Vijayawada (BZA)' },
  { value: 'hyderabad', label: 'Hyderabad (HYD)' },
  { value: 'tirupati', label: 'Tirupati (TPTY)' },
  { value: 'rajahmundry', label: 'Rajahmundry (RJY)' },
  { value: 'kakinada', label: 'Kakinada (CCT)' },
  { value: 'nellore', label: 'Nellore (NLR)' },
  { value: 'guntur', label: 'Guntur (GNT)' },
  { value: 'chennai', label: 'Chennai (MAS)' },
  { value: 'bangalore', label: 'Bangalore (SBC)' },
];

const trainClasses = [
  { value: 'sl', label: 'Sleeper (SL)' },
  { value: '3a', label: '3-Tier AC (3A)' },
  { value: '2a', label: '2-Tier AC (2A)' },
  { value: '1a', label: '1st Class AC (1A)' },
  { value: 'cc', label: 'Chair Car (CC)' },
  { value: 'ec', label: 'Executive Chair Car (EC)' },
  { value: 'gs', label: 'General Seating (GS)' },
];

interface SearchFormProps {
  isHorizontal?: boolean;
  onSearch?: (searchData: any) => void;
  className?: string;
}

export function SearchForm({ isHorizontal = false, onSearch, className }: SearchFormProps) {
  const navigate = useNavigate();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    from: "",
    to: "",
    class: "sl"
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    
    setIsLoading(true);
    
    // Simulate loading
    setTimeout(() => {
      setIsLoading(false);
      
      if (onSearch) {
        onSearch({
          from: formData.from,
          to: formData.to,
          date: date,
          class: formData.class
        });
      } else {
        navigate(`/search?from=${formData.from}&to=${formData.to}&date=${date?.toISOString()}&class=${formData.class}`);
      }
    }, 800);
  };

  return (
    <form 
      onSubmit={handleSearch} 
      className={cn(
        'glass-card rounded-2xl overflow-hidden shadow-md',
        isHorizontal ? 'p-6' : 'p-6 md:p-8',
        className
      )}
    >
      <div className={cn(
        'grid gap-4',
        isHorizontal ? 'grid-cols-1 lg:grid-cols-5' : 'grid-cols-1 md:grid-cols-2 gap-6'
      )}>
        <div className="space-y-2">
          <Label htmlFor="from">From</Label>
          <Select
            value={formData.from}
            onValueChange={(value) => handleInputChange('from', value)}
          >
            <SelectTrigger id="from" className="w-full">
              <SelectValue placeholder="Select origin" />
            </SelectTrigger>
            <SelectContent>
              {stations.map((station) => (
                <SelectItem key={station.value} value={station.value}>
                  {station.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="to">To</Label>
          <Select
            value={formData.to}
            onValueChange={(value) => handleInputChange('to', value)}
          >
            <SelectTrigger id="to" className="w-full">
              <SelectValue placeholder="Select destination" />
            </SelectTrigger>
            <SelectContent>
              {stations.map((station) => (
                <SelectItem key={station.value} value={station.value}>
                  {station.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="date">Date</Label>
          <Popover>
            <PopoverTrigger asChild>
              <Button
                id="date"
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !date && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, 'PPP') : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="class">Class</Label>
          <Select
            value={formData.class}
            onValueChange={(value) => handleInputChange('class', value)}
          >
            <SelectTrigger id="class" className="w-full">
              <SelectValue placeholder="Select class" />
            </SelectTrigger>
            <SelectContent>
              {trainClasses.map((trainClass) => (
                <SelectItem key={trainClass.value} value={trainClass.value}>
                  {trainClass.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className={cn(
          "flex items-end",
          !isHorizontal && "md:col-span-2"
        )}>
          <Button 
            type="submit" 
            className="w-full bg-gradient-to-r from-rail-500 to-rail-600 hover:from-rail-600 hover:to-rail-700 text-white font-medium"
            disabled={isLoading || !formData.from || !formData.to || !date}
          >
            {isLoading ? (
              <>
                <RefreshCw size={18} className="mr-2 animate-spin" />
                Searching...
              </>
            ) : (
              <>
                Search Trains
                <ArrowRight size={18} className="ml-2" />
              </>
            )}
          </Button>
        </div>
      </div>
    </form>
  );
}

export default SearchForm;
