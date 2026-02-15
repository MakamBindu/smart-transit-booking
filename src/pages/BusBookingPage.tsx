
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardHeader, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Badge } from '@/components/ui/badge';
import { Bus, Clock, Calendar, MapPin, User, ChevronRight } from 'lucide-react';

// Mock data for demonstration
const mockBusData = {
  id: 'bus1',
  name: 'APSRTC Super Luxury',
  busNumber: 'AP-123',
  from: 'Vijayawada',
  to: 'Hyderabad',
  departureDate: '12 April, 2025',
  departureTime: '07:30',
  arrivalTime: '12:30',
  duration: '5h 0m',
  price: 450,
  busType: 'AC',
  availableSeats: 12,
  totalSeats: 25,
  amenities: ['Charging Point', 'Water Bottle', 'Blanket'],
  seatMap: [
    [1, 2, null, 3, 4],
    [5, 6, null, 7, 8],
    [9, 10, null, 11, 12],
    [13, 14, null, 15, 16],
    [17, 18, null, 19, 20],
    [21, 22, null, 23, 24],
    [null, 25, null, null, null]
  ]
};

// Booked seats (random selection for demo)
const bookedSeats = [2, 5, 8, 13, 17, 22];

const BusBookingPage = () => {
  const navigate = useNavigate();
  const { busId } = useParams();
  const bus = mockBusData; // In a real app, we would fetch the bus details by ID
  
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [boardingPoint, setBoardingPoint] = useState('central');
  const [passengerInfo, setPassengerInfo] = useState([
    { name: '', age: '', gender: 'male' }
  ]);
  const [contactInfo, setContactInfo] = useState({
    phone: '',
    email: ''
  });
  const [currentStep, setCurrentStep] = useState(1);

  const handleSeatToggle = (seatNumber: number) => {
    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(prev => prev.filter(seat => seat !== seatNumber));
    } else {
      // Only allow selection up to 6 seats
      if (selectedSeats.length < 6) {
        setSelectedSeats(prev => [...prev, seatNumber]);
      }
    }
  };

  const handleInputChange = (index: number, field: string, value: string) => {
    const updatedPassengers = [...passengerInfo];
    updatedPassengers[index] = { ...updatedPassengers[index], [field]: value };
    setPassengerInfo(updatedPassengers);
  };

  const handleContactChange = (field: string, value: string) => {
    setContactInfo(prev => ({ ...prev, [field]: value }));
  };

  const addPassenger = () => {
    if (passengerInfo.length < selectedSeats.length) {
      setPassengerInfo(prev => [...prev, { name: '', age: '', gender: 'male' }]);
    }
  };

  const removePassenger = (index: number) => {
    if (passengerInfo.length > 1) {
      setPassengerInfo(prev => prev.filter((_, i) => i !== index));
    }
  };

  const handleNextStep = () => {
    setCurrentStep(prev => prev + 1);
  };

  const handlePreviousStep = () => {
    setCurrentStep(prev => prev - 1);
  };

  const handlePayment = () => {
    // In a real app, this would initiate the payment process
    navigate('/profile');
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">Bus Booking</h1>
        
        {/* Bus Details Card */}
        <Card className="mb-8 premium-card">
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                  <Bus size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-xl">{bus.name}</h3>
                  <p className="text-sm text-muted-foreground">{bus.busType} • {bus.busNumber}</p>
                </div>
              </div>
              
              <Badge className="bg-green-100 text-green-800 px-3 py-1 text-sm">
                {bus.availableSeats} Seats Available
              </Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-4 flex flex-col">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Clock size={14} />
                  <span className="text-sm">{bus.departureTime}</span>
                </div>
                <p className="font-medium">{bus.from}</p>
              </div>
              
              <div className="md:col-span-4 flex flex-col items-center justify-center">
                <div className="relative w-full flex items-center justify-center">
                  <div className="w-full h-[1px] bg-foreground/20"></div>
                  <div className="absolute bg-white px-2 text-xs text-muted-foreground">
                    {bus.duration}
                  </div>
                </div>
                <p className="text-xs mt-2 text-muted-foreground flex items-center gap-1">
                  <Calendar size={12} />
                  {bus.departureDate}
                </p>
              </div>
              
              <div className="md:col-span-4 flex flex-col items-end">
                <div className="flex items-center gap-2 text-muted-foreground mb-1">
                  <Clock size={14} />
                  <span className="text-sm">{bus.arrivalTime}</span>
                </div>
                <p className="font-medium">{bus.to}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        {/* Booking Steps */}
        <div className="flex justify-between items-center mb-6">
          <div 
            className={`flex items-center cursor-pointer ${currentStep >= 1 ? 'text-green-600' : 'text-gray-400'}`}
            onClick={() => currentStep > 1 && setCurrentStep(1)}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${
              currentStep >= 1 ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
            }`}>
              1
            </div>
            <span className="hidden sm:inline">Select Seats</span>
          </div>
          
          <div className="h-1 flex-1 mx-2 bg-gray-200">
            <div className={`h-full bg-green-500 ${currentStep >= 2 ? 'w-full' : 'w-0'} transition-all`}></div>
          </div>
          
          <div 
            className={`flex items-center cursor-pointer ${currentStep >= 2 ? 'text-green-600' : 'text-gray-400'}`}
            onClick={() => currentStep > 2 && setCurrentStep(2)}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${
              currentStep >= 2 ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
            }`}>
              2
            </div>
            <span className="hidden sm:inline">Passenger Info</span>
          </div>
          
          <div className="h-1 flex-1 mx-2 bg-gray-200">
            <div className={`h-full bg-green-500 ${currentStep >= 3 ? 'w-full' : 'w-0'} transition-all`}></div>
          </div>
          
          <div className={`flex items-center cursor-pointer ${currentStep >= 3 ? 'text-green-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${
              currentStep >= 3 ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
            }`}>
              3
            </div>
            <span className="hidden sm:inline">Payment</span>
          </div>
        </div>
        
        {/* Step Content */}
        <Card className="mb-8">
          <CardContent className="p-6">
            {currentStep === 1 && (
              <div className="animated-enter">
                <h3 className="text-xl font-semibold mb-4">Select Your Seats</h3>
                
                <div className="mb-6">
                  <div className="flex gap-4 justify-center mb-4">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-gray-200 rounded"></div>
                      <span className="text-sm">Available</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-green-200 border-2 border-green-500 rounded"></div>
                      <span className="text-sm">Selected</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-red-200 rounded"></div>
                      <span className="text-sm">Booked</span>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="flex justify-center mb-6">
                      <div className="w-24 h-8 bg-gray-300 rounded-t-xl flex items-center justify-center text-sm">
                        Driver
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-5 gap-3">
                      {bus.seatMap.flat().map((seatNumber, index) => {
                        if (seatNumber === null) return <div key={`empty-${index}`} className="w-8 h-8"></div>;
                        
                        const isBooked = bookedSeats.includes(seatNumber);
                        const isSelected = selectedSeats.includes(seatNumber);
                        
                        return (
                          <div 
                            key={`seat-${seatNumber}`}
                            className={`w-8 h-8 rounded flex items-center justify-center text-xs cursor-pointer ${
                              isBooked 
                                ? 'bg-red-200 cursor-not-allowed' 
                                : isSelected 
                                  ? 'bg-green-200 border-2 border-green-500' 
                                  : 'bg-gray-200 hover:bg-gray-300'
                            }`}
                            onClick={() => !isBooked && handleSeatToggle(seatNumber)}
                          >
                            {seatNumber}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
                
                <div className="mt-4">
                  <h4 className="font-medium mb-2">Boarding Point</h4>
                  <RadioGroup 
                    value={boardingPoint} 
                    onValueChange={setBoardingPoint}
                    className="flex flex-col space-y-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="central" id="central" />
                      <Label htmlFor="central">Central Bus Station, Vijayawada (06:45 AM)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="pandit" id="pandit" />
                      <Label htmlFor="pandit">Pandit Nehru Bus Station, Vijayawada (07:00 AM)</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="benz" id="benz" />
                      <Label htmlFor="benz">Benz Circle, Vijayawada (07:15 AM)</Label>
                    </div>
                  </RadioGroup>
                </div>
                
                <div className="mt-6 flex justify-between items-center">
                  <div>
                    <p className="text-sm text-muted-foreground">Selected Seats: {selectedSeats.length}</p>
                    <p className="text-lg font-semibold">
                      Total: ₹{selectedSeats.length * bus.price}
                    </p>
                  </div>
                  
                  <Button 
                    onClick={handleNextStep}
                    disabled={selectedSeats.length === 0}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Continue
                    <ChevronRight size={16} className="ml-1" />
                  </Button>
                </div>
              </div>
            )}
            
            {currentStep === 2 && (
              <div className="animated-enter">
                <h3 className="text-xl font-semibold mb-4">Passenger Details</h3>
                
                {passengerInfo.map((passenger, index) => (
                  <div key={index} className="mb-6 p-4 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center mb-4">
                      <h4 className="font-medium">Passenger {index + 1}</h4>
                      {passengerInfo.length > 1 && (
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          onClick={() => removePassenger(index)}
                          className="text-red-500 h-8"
                        >
                          Remove
                        </Button>
                      )}
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor={`name-${index}`}>Full Name</Label>
                        <Input 
                          id={`name-${index}`}
                          value={passenger.name}
                          onChange={(e) => handleInputChange(index, 'name', e.target.value)}
                          placeholder="Enter full name"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor={`age-${index}`}>Age</Label>
                        <Input 
                          id={`age-${index}`}
                          value={passenger.age}
                          onChange={(e) => handleInputChange(index, 'age', e.target.value)}
                          placeholder="Enter age"
                          type="number"
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Gender</Label>
                        <RadioGroup 
                          value={passenger.gender} 
                          onValueChange={(value) => handleInputChange(index, 'gender', value)}
                          className="flex space-x-4"
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="male" id={`male-${index}`} />
                            <Label htmlFor={`male-${index}`}>Male</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="female" id={`female-${index}`} />
                            <Label htmlFor={`female-${index}`}>Female</Label>
                          </div>
                        </RadioGroup>
                      </div>
                    </div>
                  </div>
                ))}
                
                {passengerInfo.length < selectedSeats.length && (
                  <Button 
                    variant="outline" 
                    onClick={addPassenger}
                    className="mb-6"
                  >
                    + Add Another Passenger
                  </Button>
                )}
                
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-4">Contact Information</h4>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Mobile Number</Label>
                      <Input 
                        id="phone"
                        value={contactInfo.phone}
                        onChange={(e) => handleContactChange('phone', e.target.value)}
                        placeholder="Enter 10-digit mobile number"
                      />
                    </div>
                    
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input 
                        id="email"
                        value={contactInfo.email}
                        onChange={(e) => handleContactChange('email', e.target.value)}
                        placeholder="Enter email address"
                        type="email"
                      />
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button 
                    variant="outline" 
                    onClick={handlePreviousStep}
                  >
                    Back
                  </Button>
                  
                  <Button 
                    onClick={handleNextStep}
                    disabled={!passengerInfo.every(p => p.name && p.age) || !contactInfo.phone || !contactInfo.email}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Continue to Payment
                    <ChevronRight size={16} className="ml-1" />
                  </Button>
                </div>
              </div>
            )}
            
            {currentStep === 3 && (
              <div className="animated-enter">
                <h3 className="text-xl font-semibold mb-4">Payment</h3>
                
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-medium mb-4">Booking Summary</h4>
                  
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Bus Type</span>
                      <span className="font-medium">{bus.busType}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Journey Date</span>
                      <span className="font-medium">{bus.departureDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Boarding Point</span>
                      <span className="font-medium">
                        {boardingPoint === 'central' ? 'Central Bus Station' : 
                         boardingPoint === 'pandit' ? 'Pandit Nehru Bus Station' : 'Benz Circle'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Selected Seats</span>
                      <span className="font-medium">{selectedSeats.join(', ')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Number of Passengers</span>
                      <span className="font-medium">{selectedSeats.length}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Price per Seat</span>
                      <span className="font-medium">₹{bus.price}</span>
                    </div>
                    <div className="border-t pt-3 mt-3 flex justify-between">
                      <span className="font-medium">Total Amount</span>
                      <span className="font-bold text-lg">₹{selectedSeats.length * bus.price}</span>
                    </div>
                  </div>
                </div>
                
                <div className="mb-6">
                  <h4 className="font-medium mb-4">Payment Options</h4>
                  
                  <div className="space-y-4">
                    <div className="p-4 border rounded-lg flex justify-between items-center">
                      <div className="flex items-center">
                        <RadioGroupItem value="upi" id="upi" checked />
                        <Label htmlFor="upi" className="ml-2">UPI Payment</Label>
                      </div>
                      <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/1200px-UPI-Logo-vector.svg.png" 
                           alt="UPI" className="h-6" />
                    </div>
                    
                    <div className="p-8 border rounded-lg flex flex-col items-center justify-center">
                      <div className="bg-gray-200 w-48 h-48 mb-4 flex items-center justify-center">
                        <span className="text-sm text-gray-500">QR Code Placeholder</span>
                      </div>
                      <p className="text-sm text-center text-muted-foreground mb-2">
                        Scan this QR code with any UPI app to make your payment
                      </p>
                      <p className="font-medium">UPI ID: payment@apbus</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-between">
                  <Button 
                    variant="outline" 
                    onClick={handlePreviousStep}
                  >
                    Back
                  </Button>
                  
                  <Button 
                    onClick={handlePayment}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    Complete Payment
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default BusBookingPage;
