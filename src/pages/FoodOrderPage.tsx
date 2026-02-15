
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Minus, ArrowLeft, Clock, ChevronRight } from 'lucide-react';

// Mock food items (reused from other pages)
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
    longDescription: 'A traditional Indian meal with a variety of dishes. Our veg thali includes steamed rice, dal, two vegetable dishes, four rotis, papad, pickle, and a sweet dish. Perfect for a complete and balanced meal.',
    allergens: ['Wheat', 'Dairy'],
    ingredients: ['Rice', 'Wheat Flour', 'Lentils', 'Vegetables', 'Spices', 'Dairy'],
    nutritionalInfo: {
      calories: 650,
      protein: '18g',
      carbs: '95g',
      fat: '22g'
    }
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
    longDescription: 'Aromatic basmati rice cooked with tender chicken pieces, herbs, and spices. Served with raita and salad. Our biryani is prepared in the traditional dum style for maximum flavor.',
    allergens: ['None'],
    ingredients: ['Basmati Rice', 'Chicken', 'Onions', 'Tomatoes', 'Spices', 'Yogurt', 'Mint', 'Coriander'],
    nutritionalInfo: {
      calories: 720,
      protein: '32g',
      carbs: '88g',
      fat: '28g'
    }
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
    longDescription: 'Crispy rice and lentil crepe filled with spiced potato mixture. Served with sambar and coconut chutney. Our dosas are made fresh to order for the perfect crispiness.',
    allergens: ['None'],
    ingredients: ['Rice', 'Lentils', 'Potatoes', 'Onions', 'Spices', 'Mustard Seeds'],
    nutritionalInfo: {
      calories: 450,
      protein: '12g',
      carbs: '72g',
      fat: '14g'
    }
  },
];

const FoodOrderPage = () => {
  const navigate = useNavigate();
  const { itemId } = useParams();
  const foodItem = foodItems.find(item => item.id === itemId);
  
  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState('');
  
  const handleQuantityChange = (change: number) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };
  
  const handleAddToCart = () => {
    // In a real app, this would add the item to cart in a global state/context
    navigate('/food/cart');
  };
  
  const handleBackToMenu = () => {
    navigate('/food');
  };
  
  if (!foodItem) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-2">Food Item Not Found</h2>
          <p className="text-muted-foreground mb-4">The food item you're looking for doesn't exist</p>
          <Button onClick={handleBackToMenu}>Back to Menu</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-5xl mx-auto">
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={handleBackToMenu}
          className="mb-6"
        >
          <ArrowLeft size={16} className="mr-1" />
          Back to Menu
        </Button>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Food Image */}
          <div>
            <div className="rounded-lg overflow-hidden h-72 md:h-96 mb-4">
              <img 
                src={foodItem.image} 
                alt={foodItem.name} 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-md overflow-hidden h-20">
                <img 
                  src={foodItem.image} 
                  alt={foodItem.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-md overflow-hidden h-20">
                <img 
                  src={foodItem.image} 
                  alt={foodItem.name} 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="rounded-md overflow-hidden h-20">
                <img 
                  src={foodItem.image} 
                  alt={foodItem.name} 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
          
          {/* Food Details */}
          <div>
            <div className="flex items-start justify-between mb-3">
              <h1 className="text-3xl font-bold">{foodItem.name}</h1>
              <Badge className={foodItem.isVeg ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}>
                {foodItem.isVeg ? "Veg" : "Non-Veg"}
              </Badge>
            </div>
            
            <p className="text-xl font-semibold mb-3">₹{foodItem.price}</p>
            
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
              <Clock size={14} />
              {foodItem.prepTime} preparation time
            </div>
            
            <p className="text-muted-foreground mb-6">
              {foodItem.longDescription}
            </p>
            
            <Card className="mb-6">
              <CardContent className="p-4">
                <h3 className="font-medium mb-2">Nutritional Information</h3>
                <div className="grid grid-cols-4 gap-2 text-sm">
                  <div className="bg-muted p-2 rounded text-center">
                    <p className="font-medium">{foodItem.nutritionalInfo.calories}</p>
                    <p className="text-muted-foreground text-xs">Calories</p>
                  </div>
                  <div className="bg-muted p-2 rounded text-center">
                    <p className="font-medium">{foodItem.nutritionalInfo.protein}</p>
                    <p className="text-muted-foreground text-xs">Protein</p>
                  </div>
                  <div className="bg-muted p-2 rounded text-center">
                    <p className="font-medium">{foodItem.nutritionalInfo.carbs}</p>
                    <p className="text-muted-foreground text-xs">Carbs</p>
                  </div>
                  <div className="bg-muted p-2 rounded text-center">
                    <p className="font-medium">{foodItem.nutritionalInfo.fat}</p>
                    <p className="text-muted-foreground text-xs">Fat</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <div className="mb-6">
              <h3 className="font-medium mb-2">Allergens</h3>
              <div className="flex flex-wrap gap-2">
                {foodItem.allergens.map((allergen, index) => (
                  <Badge key={index} variant="outline">
                    {allergen}
                  </Badge>
                ))}
              </div>
            </div>
            
            <div className="mb-6">
              <h3 className="font-medium mb-2">Special Instructions</h3>
              <Textarea 
                placeholder="Any specific preferences or dietary restrictions?"
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                className="resize-none"
              />
            </div>
            
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <Button 
                  size="icon" 
                  variant="outline" 
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                >
                  <Minus size={18} />
                </Button>
                
                <span className="font-medium text-lg w-8 text-center">
                  {quantity}
                </span>
                
                <Button 
                  size="icon" 
                  variant="outline" 
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= 10}
                >
                  <Plus size={18} />
                </Button>
              </div>
              
              <Button 
                onClick={handleAddToCart}
                className="bg-orange-500 hover:bg-orange-600 flex-1 ml-6"
              >
                Add to Cart - ₹{foodItem.price * quantity}
                <ChevronRight size={16} className="ml-1" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FoodOrderPage;
