
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardFooter 
} from '@/components/ui/card';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { 
  ArrowLeft, 
  Plus, 
  Minus, 
  Trash2, 
  Clock, 
  ChevronRight,
  Utensils
} from 'lucide-react';

// Mock food items (reused from FoodMenuPage)
const foodItems = [
  {
    id: 'food1',
    name: 'Veg Thali',
    description: 'Rice, Dal, Sabzi, Roti, Papad, Pickle',
    price: 120,
    category: 'veg',
    type: 'meal',
    image: 'https://source.unsplash.com/random/300x200/?thali',
    prepTime: '10 min',
    rating: 4.5,
    isVeg: true,
  },
  {
    id: 'food2',
    name: 'Chicken Biryani',
    description: 'Spicy chicken biryani with raita',
    price: 180,
    category: 'non-veg',
    type: 'meal',
    image: 'https://source.unsplash.com/random/300x200/?biryani',
    prepTime: '15 min',
    rating: 4.7,
    isVeg: false,
  },
  {
    id: 'food3',
    name: 'Masala Dosa',
    description: 'South Indian dosa with potato filling',
    price: 90,
    category: 'veg',
    type: 'breakfast',
    image: 'https://source.unsplash.com/random/300x200/?dosa',
    prepTime: '8 min',
    rating: 4.6,
    isVeg: true,
  },
];

// Simulated cart data with a few items
const initialCartItems = [
  { id: 'food1', quantity: 2 },
  { id: 'food2', quantity: 1 },
];

const FoodCartPage = () => {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState(initialCartItems);
  const [deliveryMethod, setDeliveryMethod] = useState('train');
  const [deliveryInfo, setDeliveryInfo] = useState({
    trainOrBusNumber: '',
    seatNumber: '',
    station: 'vijayawada',
    name: '',
    phone: '',
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState('upi');
  
  const getItemDetails = (itemId: string) => {
    return foodItems.find(item => item.id === itemId);
  };
  
  const handleQuantityChange = (itemId: string, change: number) => {
    const existingItem = cartItems.find(item => item.id === itemId);
    
    if (existingItem) {
      const newQuantity = existingItem.quantity + change;
      
      if (newQuantity <= 0) {
        setCartItems(cartItems.filter(item => item.id !== itemId));
      } else {
        setCartItems(
          cartItems.map(item => 
            item.id === itemId ? { ...item, quantity: newQuantity } : item
          )
        );
      }
    }
  };
  
  const handleRemoveItem = (itemId: string) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
  };
  
  const handleDeliveryInfoChange = (field: string, value: string) => {
    setDeliveryInfo(prev => ({ ...prev, [field]: value }));
  };
  
  const handleContinueShopping = () => {
    navigate('/food');
  };
  
  const handleNextStep = () => {
    setCurrentStep(prev => prev + 1);
  };
  
  const handlePreviousStep = () => {
    setCurrentStep(prev => prev - 1);
  };
  
  const handleCompleteOrder = () => {
    // In a real app, this would process the order
    navigate('/profile');
  };
  
  const calculateSubtotal = () => {
    return cartItems.reduce((total, item) => {
      const foodItem = getItemDetails(item.id);
      return total + (foodItem ? foodItem.price * item.quantity : 0);
    }, 0);
  };
  
  const calculateTaxes = () => {
    return Math.round(calculateSubtotal() * 0.05);
  };
  
  const calculateDeliveryFee = () => {
    return cartItems.length > 0 ? 30 : 0;
  };
  
  const calculateTotal = () => {
    return calculateSubtotal() + calculateTaxes() + calculateDeliveryFee();
  };
  
  const isFormValid = () => {
    if (currentStep === 1) {
      return cartItems.length > 0;
    } else if (currentStep === 2) {
      const { trainOrBusNumber, seatNumber, name, phone } = deliveryInfo;
      return trainOrBusNumber && seatNumber && name && phone;
    }
    return true;
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center mb-6">
          <Button 
            variant="ghost" 
            size="sm" 
            onClick={handleContinueShopping}
            className="mr-4"
          >
            <ArrowLeft size={16} className="mr-1" />
            Back
          </Button>
          <h1 className="text-3xl font-bold">Your Food Cart</h1>
        </div>
        
        {/* Steps indicator */}
        <div className="flex justify-between items-center mb-8">
          <div 
            className={`flex items-center cursor-pointer ${currentStep >= 1 ? 'text-orange-600' : 'text-gray-400'}`}
            onClick={() => currentStep > 1 && setCurrentStep(1)}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${
              currentStep >= 1 ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-400'
            }`}>
              1
            </div>
            <span className="hidden sm:inline">Cart Items</span>
          </div>
          
          <div className="h-1 flex-1 mx-2 bg-gray-200">
            <div className={`h-full bg-orange-500 ${currentStep >= 2 ? 'w-full' : 'w-0'} transition-all`}></div>
          </div>
          
          <div 
            className={`flex items-center cursor-pointer ${currentStep >= 2 ? 'text-orange-600' : 'text-gray-400'}`}
            onClick={() => currentStep > 2 && setCurrentStep(2)}
          >
            <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${
              currentStep >= 2 ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-400'
            }`}>
              2
            </div>
            <span className="hidden sm:inline">Delivery Info</span>
          </div>
          
          <div className="h-1 flex-1 mx-2 bg-gray-200">
            <div className={`h-full bg-orange-500 ${currentStep >= 3 ? 'w-full' : 'w-0'} transition-all`}></div>
          </div>
          
          <div className={`flex items-center cursor-pointer ${currentStep >= 3 ? 'text-orange-600' : 'text-gray-400'}`}>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${
              currentStep >= 3 ? 'bg-orange-100 text-orange-600' : 'bg-gray-100 text-gray-400'
            }`}>
              3
            </div>
            <span className="hidden sm:inline">Payment</span>
          </div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <Card>
              <CardContent className="p-6">
                {currentStep === 1 && (
                  <div className="animated-enter">
                    <h2 className="text-xl font-semibold mb-4">Cart Items ({cartItems.length})</h2>
                    
                    {cartItems.length === 0 ? (
                      <div className="text-center py-8">
                        <div className="w-16 h-16 rounded-full bg-orange-100 flex items-center justify-center mx-auto mb-4">
                          <Utensils size={24} className="text-orange-500" />
                        </div>
                        <h3 className="text-lg font-medium mb-2">Your cart is empty</h3>
                        <p className="text-muted-foreground mb-4">Add some delicious items to your cart</p>
                        <Button 
                          onClick={handleContinueShopping}
                          className="bg-orange-500 hover:bg-orange-600"
                        >
                          Browse Menu
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {cartItems.map(item => {
                          const foodItem = getItemDetails(item.id);
                          if (!foodItem) return null;
                          
                          return (
                            <div key={item.id} className="flex border-b pb-4">
                              <div className="w-20 h-20 overflow-hidden rounded-lg mr-4">
                                <img 
                                  src={foodItem.image} 
                                  alt={foodItem.name} 
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              
                              <div className="flex-1">
                                <div className="flex justify-between">
                                  <h3 className="font-medium">{foodItem.name}</h3>
                                  <p className="font-semibold">₹{foodItem.price * item.quantity}</p>
                                </div>
                                
                                <p className="text-sm text-muted-foreground mb-2">
                                  {foodItem.description}
                                </p>
                                
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <Button 
                                      size="icon" 
                                      variant="outline" 
                                      className="h-7 w-7"
                                      onClick={() => handleQuantityChange(item.id, -1)}
                                    >
                                      <Minus size={14} />
                                    </Button>
                                    
                                    <span className="font-medium w-6 text-center">
                                      {item.quantity}
                                    </span>
                                    
                                    <Button 
                                      size="icon" 
                                      variant="outline" 
                                      className="h-7 w-7"
                                      onClick={() => handleQuantityChange(item.id, 1)}
                                    >
                                      <Plus size={14} />
                                    </Button>
                                  </div>
                                  
                                  <Button 
                                    variant="ghost" 
                                    size="sm" 
                                    className="text-red-500 h-7 px-2"
                                    onClick={() => handleRemoveItem(item.id)}
                                  >
                                    <Trash2 size={14} className="mr-1" />
                                    Remove
                                  </Button>
                                </div>
                              </div>
                            </div>
                          );
                        })}
                        
                        <div className="mt-6 flex justify-end">
                          <Button 
                            onClick={handleNextStep}
                            disabled={!isFormValid()}
                            className="bg-orange-500 hover:bg-orange-600"
                          >
                            Continue
                            <ChevronRight size={16} className="ml-1" />
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
                
                {currentStep === 2 && (
                  <div className="animated-enter">
                    <h2 className="text-xl font-semibold mb-4">Delivery Information</h2>
                    
                    <div className="space-y-6">
                      <div>
                        <h3 className="text-base font-medium mb-3">Delivery Method</h3>
                        <RadioGroup 
                          value={deliveryMethod} 
                          onValueChange={setDeliveryMethod}
                          className="flex flex-col space-y-2"
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="train" id="train" />
                            <Label htmlFor="train">Deliver to Train</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="bus" id="bus" />
                            <Label htmlFor="bus">Deliver to Bus</Label>
                          </div>
                        </RadioGroup>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="trainOrBusNumber">
                            {deliveryMethod === 'train' ? 'Train Number/Name' : 'Bus Number/Name'}
                          </Label>
                          <Input 
                            id="trainOrBusNumber"
                            value={deliveryInfo.trainOrBusNumber}
                            onChange={(e) => handleDeliveryInfoChange('trainOrBusNumber', e.target.value)}
                            placeholder={deliveryMethod === 'train' ? 'e.g., 12724 Telangana Express' : 'e.g., AP-123 Super Luxury'}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="seatNumber">Seat/Berth Number</Label>
                          <Input 
                            id="seatNumber"
                            value={deliveryInfo.seatNumber}
                            onChange={(e) => handleDeliveryInfoChange('seatNumber', e.target.value)}
                            placeholder="e.g., B1-23 or 45"
                          />
                        </div>
                      </div>
                      
                      <div className="space-y-2">
                        <Label htmlFor="station">Delivery Station</Label>
                        <Select
                          value={deliveryInfo.station}
                          onValueChange={(value) => handleDeliveryInfoChange('station', value)}
                        >
                          <SelectTrigger id="station">
                            <SelectValue placeholder="Select station" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="vijayawada">Vijayawada Junction</SelectItem>
                            <SelectItem value="rajahmundry">Rajahmundry</SelectItem>
                            <SelectItem value="kakinada">Kakinada Town</SelectItem>
                            <SelectItem value="tirupati">Tirupati</SelectItem>
                            <SelectItem value="nellore">Nellore</SelectItem>
                            <SelectItem value="guntur">Guntur</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Full Name</Label>
                          <Input 
                            id="name"
                            value={deliveryInfo.name}
                            onChange={(e) => handleDeliveryInfoChange('name', e.target.value)}
                            placeholder="Enter your name"
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="phone">Mobile Number</Label>
                          <Input 
                            id="phone"
                            value={deliveryInfo.phone}
                            onChange={(e) => handleDeliveryInfoChange('phone', e.target.value)}
                            placeholder="Enter 10-digit mobile number"
                          />
                        </div>
                      </div>
                      
                      <div className="mt-6 flex justify-between">
                        <Button 
                          variant="outline" 
                          onClick={handlePreviousStep}
                        >
                          Back
                        </Button>
                        
                        <Button 
                          onClick={handleNextStep}
                          disabled={!isFormValid()}
                          className="bg-orange-500 hover:bg-orange-600"
                        >
                          Continue to Payment
                          <ChevronRight size={16} className="ml-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
                
                {currentStep === 3 && (
                  <div className="animated-enter">
                    <h2 className="text-xl font-semibold mb-4">Payment</h2>
                    
                    <div className="mb-6 space-y-4">
                      <h3 className="text-base font-medium">Payment Method</h3>
                      
                      <RadioGroup 
                        value={paymentMethod} 
                        onValueChange={setPaymentMethod}
                        className="space-y-2"
                      >
                        <div className="flex items-center space-x-2 border rounded-lg p-3">
                          <RadioGroupItem value="upi" id="upi" />
                          <Label htmlFor="upi" className="flex-1">UPI Payment</Label>
                          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/1200px-UPI-Logo-vector.svg.png" 
                               alt="UPI" className="h-6" />
                        </div>
                        
                        <div className="flex items-center space-x-2 border rounded-lg p-3">
                          <RadioGroupItem value="cod" id="cod" />
                          <Label htmlFor="cod" className="flex-1">Cash on Delivery</Label>
                          <img src="https://cdn-icons-png.flaticon.com/512/2331/2331698.png" 
                               alt="Cash on Delivery" className="h-6" />
                        </div>
                      </RadioGroup>
                      
                      {paymentMethod === 'upi' && (
                        <div className="p-8 border rounded-lg flex flex-col items-center justify-center">
                          <div className="bg-gray-200 w-48 h-48 mb-4 flex items-center justify-center">
                            <span className="text-sm text-gray-500">QR Code Placeholder</span>
                          </div>
                          <p className="text-sm text-center text-muted-foreground mb-2">
                            Scan this QR code with any UPI app to make your payment
                          </p>
                          <p className="font-medium">UPI ID: foodpayment@aponline</p>
                        </div>
                      )}
                    </div>
                    
                    <div className="mt-6 flex justify-between">
                      <Button 
                        variant="outline" 
                        onClick={handlePreviousStep}
                      >
                        Back
                      </Button>
                      
                      <Button 
                        onClick={handleCompleteOrder}
                        className="bg-orange-500 hover:bg-orange-600"
                      >
                        {paymentMethod === 'upi' ? 'Confirm Payment' : 'Place Order'}
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
          
          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>₹{calculateSubtotal()}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Taxes (5%)</span>
                    <span>₹{calculateTaxes()}</span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Delivery Fee</span>
                    <span>₹{calculateDeliveryFee()}</span>
                  </div>
                  
                  <div className="border-t pt-3 mt-3 flex justify-between font-semibold">
                    <span>Total</span>
                    <span>₹{calculateTotal()}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col space-y-4">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock size={14} />
                  Estimated delivery time: 30-45 minutes
                </div>
                
                <Button 
                  variant="outline" 
                  className="w-full" 
                  onClick={handleContinueShopping}
                >
                  Add More Items
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodCartPage;
