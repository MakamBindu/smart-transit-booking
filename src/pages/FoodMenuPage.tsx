
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Utensils, 
  Clock, 
  ShoppingCart, 
  Plus, 
  Minus,
  Search,
  SlidersHorizontal,
  Star
} from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Navbar } from '@/components/layout/Navbar';

// Mock food items data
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
  {
    id: 'food4',
    name: 'Paneer Butter Masala',
    description: 'Rich and creamy paneer curry',
    price: 150,
    category: 'veg',
    type: 'meal',
    image: 'https://source.unsplash.com/random/300x200/?paneer',
    prepTime: '12 min',
    rating: 4.4,
    isVeg: true,
  },
  {
    id: 'food5',
    name: 'Egg Curry',
    description: 'Spicy egg curry with onion and tomato gravy',
    price: 110,
    category: 'non-veg',
    type: 'meal',
    image: 'https://source.unsplash.com/random/300x200/?eggcurry',
    prepTime: '10 min',
    rating: 4.3,
    isVeg: false,
  },
  {
    id: 'food6',
    name: 'Vada Pav',
    description: 'Mumbai\'s favorite street food',
    price: 40,
    category: 'veg',
    type: 'snack',
    image: 'https://source.unsplash.com/random/300x200/?vadapav',
    prepTime: '5 min',
    rating: 4.2,
    isVeg: true,
  },
];

const FoodMenuPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState({
    type: 'all',
    category: 'all',
  });
  const [cartItems, setCartItems] = useState<{id: string; quantity: number}[]>([]);
  
  const handleFilterChange = (filterType: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };
  
  const handleAddToCart = (itemId: string) => {
    const existingItem = cartItems.find(item => item.id === itemId);
    
    if (existingItem) {
      setCartItems(
        cartItems.map(item => 
          item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCartItems([...cartItems, { id: itemId, quantity: 1 }]);
    }
  };
  
  const handleRemoveFromCart = (itemId: string) => {
    const existingItem = cartItems.find(item => item.id === itemId);
    
    if (existingItem && existingItem.quantity > 1) {
      setCartItems(
        cartItems.map(item => 
          item.id === itemId ? { ...item, quantity: item.quantity - 1 } : item
        )
      );
    } else {
      setCartItems(cartItems.filter(item => item.id !== itemId));
    }
  };
  
  const getItemQuantity = (itemId: string) => {
    const item = cartItems.find(item => item.id === itemId);
    return item ? item.quantity : 0;
  };
  
  const getTotalCartItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };
  
  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const foodItem = foodItems.find(food => food.id === item.id);
      return total + (foodItem ? foodItem.price * item.quantity : 0);
    }, 0);
  };
  
  const handleViewCart = () => {
    navigate('/food/cart');
  };
  
  const filteredFoodItems = foodItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filters.type === 'all' || item.type === filters.type;
    const matchesCategory = filters.category === 'all' || item.category === filters.category;
    
    return matchesSearch && matchesType && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-amber-50 to-orange-50">
      <Navbar />
      
      <div className="pt-24 pb-24 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold mb-3 text-amber-900">Delicious Train & Bus Food</h1>
            <p className="text-lg text-amber-700 max-w-2xl mx-auto">
              Enjoy quality meals during your journey. Order now for delivery at your seat.
            </p>
          </div>
          
          {/* Search and Filters */}
          <div className="mb-8">
            <div className="glass-card p-6 rounded-xl border border-amber-200 shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-3 mb-4">
                  <div className="relative">
                    <Search className="absolute left-3 top-2.5 h-5 w-5 text-amber-500" />
                    <Input
                      placeholder="Search for food items..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 border-amber-200 focus:ring-amber-500"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="type" className="font-medium text-amber-900">Food Type</Label>
                  <Select
                    value={filters.type}
                    onValueChange={(value) => handleFilterChange('type', value)}
                  >
                    <SelectTrigger id="type" className="border-amber-200 focus:ring-amber-500">
                      <SelectValue placeholder="Select Type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Types</SelectItem>
                      <SelectItem value="breakfast">Breakfast</SelectItem>
                      <SelectItem value="meal">Main Course</SelectItem>
                      <SelectItem value="snack">Snacks</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label htmlFor="category" className="font-medium text-amber-900">Category</Label>
                  <Select
                    value={filters.category}
                    onValueChange={(value) => handleFilterChange('category', value)}
                  >
                    <SelectTrigger id="category" className="border-amber-200 focus:ring-amber-500">
                      <SelectValue placeholder="Select Category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Categories</SelectItem>
                      <SelectItem value="veg">Vegetarian</SelectItem>
                      <SelectItem value="non-veg">Non-Vegetarian</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                
                <Button variant="outline" className="flex items-center gap-2 border-amber-300 text-amber-800 hover:bg-amber-100">
                  <SlidersHorizontal size={16} />
                  More Filters
                </Button>
              </div>
            </div>
          </div>
          
          {/* Food Items Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredFoodItems.map((food) => (
              <Card key={food.id} className="overflow-hidden hover:shadow-lg transition-all border border-amber-200 bg-white">
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={food.image} 
                    alt={food.name} 
                    className="w-full h-full object-cover transition-transform hover:scale-105"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge className={food.isVeg 
                      ? "bg-green-100 text-green-800 border border-green-300" 
                      : "bg-red-100 text-red-800 border border-red-300"
                    }>
                      {food.isVeg ? "Veg" : "Non-Veg"}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-lg text-amber-900">{food.name}</h3>
                    <div className="flex items-center bg-amber-100 px-2 py-0.5 rounded text-amber-700 text-sm">
                      <Star size={14} className="fill-amber-500 text-amber-500 mr-1" />
                      {food.rating}
                    </div>
                  </div>
                  
                  <p className="text-sm text-amber-700 mb-4">{food.description}</p>
                  
                  <div className="flex items-center justify-between mb-4">
                    <p className="font-semibold text-lg text-amber-900">₹{food.price}</p>
                    <div className="flex items-center gap-2 text-sm text-amber-700 bg-amber-50 px-2 py-1 rounded-full border border-amber-200">
                      <Clock size={14} />
                      {food.prepTime}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    {getItemQuantity(food.id) > 0 ? (
                      <div className="flex items-center gap-3">
                        <Button 
                          size="icon" 
                          variant="outline" 
                          className="h-8 w-8 rounded-full border-amber-300 text-amber-700 hover:bg-amber-100"
                          onClick={() => handleRemoveFromCart(food.id)}
                        >
                          <Minus size={16} />
                        </Button>
                        
                        <span className="font-medium w-6 text-center text-amber-900">
                          {getItemQuantity(food.id)}
                        </span>
                        
                        <Button 
                          size="icon" 
                          variant="outline" 
                          className="h-8 w-8 rounded-full border-amber-300 text-amber-700 hover:bg-amber-100"
                          onClick={() => handleAddToCart(food.id)}
                        >
                          <Plus size={16} />
                        </Button>
                      </div>
                    ) : (
                      <Button 
                        onClick={() => handleAddToCart(food.id)}
                        className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white transition-all duration-300"
                      >
                        Add to Cart
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Cart Summary (Fixed at bottom if items in cart) */}
          {getTotalCartItems() > 0 && (
            <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-amber-200 shadow-lg py-4 px-4 z-30">
              <div className="max-w-6xl mx-auto flex justify-between items-center">
                <div>
                  <p className="text-sm text-amber-700">{getTotalCartItems()} items in cart</p>
                  <p className="text-xl font-semibold text-amber-900">₹{getTotalPrice()}</p>
                </div>
                
                <Button 
                  onClick={handleViewCart}
                  className="bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white transition-all duration-300"
                >
                  <ShoppingCart size={18} className="mr-2" />
                  View Cart
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FoodMenuPage;
