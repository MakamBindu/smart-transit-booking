
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { PlusCircle, MinusCircle, UserCircle } from 'lucide-react';

interface PassengerFormProps {
  onAddPassenger: (passenger: any) => void;
  maxPassengers?: number;
}

export function PassengerForm({ onAddPassenger, maxPassengers = 5 }: PassengerFormProps) {
  const [passengers, setPassengers] = useState([
    {
      id: 1,
      name: '',
      age: '',
      gender: 'male',
      berthPreference: 'no-preference',
      concession: false,
      concessionType: '',
      meal: false,
      mealType: '',
    },
  ]);

  const handleInputChange = (id: number, field: string, value: any) => {
    setPassengers(prev => 
      prev.map(passenger => 
        passenger.id === id ? { ...passenger, [field]: value } : passenger
      )
    );
  };

  const addPassenger = () => {
    if (passengers.length < maxPassengers) {
      setPassengers(prev => [
        ...prev,
        {
          id: Date.now(),
          name: '',
          age: '',
          gender: 'male',
          berthPreference: 'no-preference',
          concession: false,
          concessionType: '',
          meal: false,
          mealType: '',
        },
      ]);
    }
  };

  const removePassenger = (id: number) => {
    if (passengers.length > 1) {
      setPassengers(prev => prev.filter(passenger => passenger.id !== id));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddPassenger(passengers);
  };

  const berthOptions = [
    { value: 'no-preference', label: 'No Preference' },
    { value: 'lower', label: 'Lower Berth' },
    { value: 'middle', label: 'Middle Berth' },
    { value: 'upper', label: 'Upper Berth' },
    { value: 'side-lower', label: 'Side Lower' },
    { value: 'side-upper', label: 'Side Upper' },
  ];

  const concessionOptions = [
    { value: 'senior-citizen', label: 'Senior Citizen' },
    { value: 'student', label: 'Student' },
    { value: 'armed-forces', label: 'Armed Forces' },
    { value: 'differently-abled', label: 'Differently Abled' },
  ];

  const mealOptions = [
    { value: 'veg', label: 'Vegetarian' },
    { value: 'non-veg', label: 'Non-Vegetarian' },
    { value: 'jain', label: 'Jain Meal' },
    { value: 'diabetic', label: 'Diabetic Meal' },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {passengers.map((passenger, index) => (
        <div key={passenger.id} className="premium-card rounded-xl p-5 space-y-5">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <UserCircle size={20} className="text-rail-500" />
              <h3 className="font-medium">Passenger {index + 1}</h3>
            </div>
            {passengers.length > 1 && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="text-destructive hover:text-destructive/90"
                onClick={() => removePassenger(passenger.id)}
              >
                <MinusCircle size={16} className="mr-1" />
                Remove
              </Button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor={`name-${passenger.id}`}>Full Name</Label>
              <Input
                id={`name-${passenger.id}`}
                placeholder="Enter full name"
                value={passenger.name}
                onChange={(e) => handleInputChange(passenger.id, 'name', e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor={`age-${passenger.id}`}>Age</Label>
              <Input
                id={`age-${passenger.id}`}
                type="number"
                placeholder="Enter age"
                min="1"
                max="120"
                value={passenger.age}
                onChange={(e) => handleInputChange(passenger.id, 'age', e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Gender</Label>
              <RadioGroup
                value={passenger.gender}
                onValueChange={(value) => handleInputChange(passenger.id, 'gender', value)}
                className="flex space-x-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="male" id={`male-${passenger.id}`} />
                  <Label htmlFor={`male-${passenger.id}`} className="cursor-pointer">Male</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="female" id={`female-${passenger.id}`} />
                  <Label htmlFor={`female-${passenger.id}`} className="cursor-pointer">Female</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="other" id={`other-${passenger.id}`} />
                  <Label htmlFor={`other-${passenger.id}`} className="cursor-pointer">Other</Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label htmlFor={`berth-${passenger.id}`}>Berth Preference</Label>
              <Select
                value={passenger.berthPreference}
                onValueChange={(value) => handleInputChange(passenger.id, 'berthPreference', value)}
              >
                <SelectTrigger id={`berth-${passenger.id}`}>
                  <SelectValue placeholder="Select berth preference" />
                </SelectTrigger>
                <SelectContent>
                  {berthOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id={`concession-${passenger.id}`}
                    checked={passenger.concession}
                    onCheckedChange={(checked) => 
                      handleInputChange(passenger.id, 'concession', checked === true)
                    }
                  />
                  <div className="grid gap-1.5 leading-none">
                    <Label
                      htmlFor={`concession-${passenger.id}`}
                      className="cursor-pointer"
                    >
                      Apply Concession
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Special fares for eligible passengers
                    </p>
                  </div>
                </div>

                {passenger.concession && (
                  <div className="space-y-2">
                    <Label htmlFor={`concession-type-${passenger.id}`}>Concession Type</Label>
                    <Select
                      value={passenger.concessionType}
                      onValueChange={(value) => handleInputChange(passenger.id, 'concessionType', value)}
                    >
                      <SelectTrigger id={`concession-type-${passenger.id}`}>
                        <SelectValue placeholder="Select concession type" />
                      </SelectTrigger>
                      <SelectContent>
                        {concessionOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-2">
                  <Checkbox
                    id={`meal-${passenger.id}`}
                    checked={passenger.meal}
                    onCheckedChange={(checked) => 
                      handleInputChange(passenger.id, 'meal', checked === true)
                    }
                  />
                  <div className="grid gap-1.5 leading-none">
                    <Label
                      htmlFor={`meal-${passenger.id}`}
                      className="cursor-pointer"
                    >
                      Add Meal
                    </Label>
                    <p className="text-sm text-muted-foreground">
                      Pre-order meals for your journey
                    </p>
                  </div>
                </div>

                {passenger.meal && (
                  <div className="space-y-2">
                    <Label htmlFor={`meal-type-${passenger.id}`}>Meal Preference</Label>
                    <Select
                      value={passenger.mealType}
                      onValueChange={(value) => handleInputChange(passenger.id, 'mealType', value)}
                    >
                      <SelectTrigger id={`meal-type-${passenger.id}`}>
                        <SelectValue placeholder="Select meal type" />
                      </SelectTrigger>
                      <SelectContent>
                        {mealOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      ))}

      {passengers.length < maxPassengers && (
        <Button
          type="button"
          variant="outline"
          onClick={addPassenger}
          className="w-full border-dashed"
        >
          <PlusCircle size={16} className="mr-2" />
          Add Another Passenger
        </Button>
      )}

      <Button
        type="submit"
        className="w-full bg-gradient-to-r from-rail-500 to-rail-600 hover:from-rail-600 hover:to-rail-700"
      >
        Continue to Payment
      </Button>
    </form>
  );
}

export default PassengerForm;
