
import React from 'react';
import { CalendarDays, Clock, MapPin, User, Train, Bus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

interface TicketCardProps {
  ticket: {
    id: string;
    pnr: string;
    trainName?: string;
    trainNumber?: string;
    busName?: string;
    busNumber?: string;
    from: string;
    to: string;
    departureDate: string;
    departureTime: string;
    arrivalTime: string;
    passengers: number;
    status: string;
    class: string;
    type?: string;
  };
  onClick?: () => void;
  className?: string;
}

export function TicketCard({ ticket, onClick, className }: TicketCardProps) {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed': return 'bg-green-100 text-green-800';
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'canceled': return 'bg-red-100 text-red-800';
      case 'rac': return 'bg-blue-100 text-blue-800';
      case 'waitlist': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };
  
  const getClassLabel = (classCode: string) => {
    switch (classCode.toLowerCase()) {
      case 'sl': return 'Sleeper';
      case '3a': return '3AC';
      case '2a': return '2AC';
      case '1a': return '1AC';
      case 'cc': return 'Chair Car';
      case 'ec': return 'Exec. Chair';
      case 'gs': return 'General';
      case 'ac': return 'AC';
      case 'nonac': return 'Non-AC';
      case 'seater': return 'Seater';
      case 'sleeper': return 'Sleeper';
      default: return classCode;
    }
  };

  const isTrainTicket = !ticket.type || ticket.type !== 'bus';
  const vehicleName = isTrainTicket ? ticket.trainName : ticket.busName;
  const vehicleNumber = isTrainTicket ? ticket.trainNumber : ticket.busNumber;

  return (
    <div 
      className={cn(
        "ticket-card cursor-pointer transition-all duration-300 hover:shadow-lg",
        className
      )}
      onClick={onClick}
    >
      <div className="ticket-perforation"></div>
      
      <div className="p-5 md:p-6">
        <div className="flex justify-between items-start mb-6">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge className={cn("capitalize", getStatusColor(ticket.status))}>
                {ticket.status}
              </Badge>
              <span className="text-xs text-muted-foreground">PNR: {ticket.pnr}</span>
            </div>
            <h3 className="font-semibold text-lg text-amber-900">{vehicleName}</h3>
            <p className="text-sm text-amber-700">{vehicleNumber}</p>
          </div>
          
          <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center">
            {isTrainTicket ? (
              <Train size={28} className="text-amber-700" />
            ) : (
              <Bus size={28} className="text-amber-700" />
            )}
          </div>
        </div>
        
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 md:col-span-3 lg:col-span-2">
            <div className="space-y-1">
              <p className="text-xs text-amber-700 flex items-center">
                <CalendarDays size={12} className="mr-1" />
                {ticket.departureDate}
              </p>
              <p className="text-sm font-medium flex items-center text-amber-900">
                <Clock size={14} className="mr-1 text-amber-700" />
                {ticket.departureTime}
              </p>
            </div>
          </div>
          
          <div className="col-span-12 md:col-span-6 lg:col-span-8">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-start">
                  <MapPin size={16} className="mt-0.5 mr-1 text-amber-700 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-amber-900">{ticket.from}</p>
                    <p className="text-xs text-amber-700">Departure</p>
                  </div>
                </div>
                
                <div className="hidden sm:block w-24 h-[1px] bg-amber-300"></div>
                
                <div className="flex items-start">
                  <MapPin size={16} className="mt-0.5 mr-1 text-amber-700 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-amber-900">{ticket.to}</p>
                    <p className="text-xs text-amber-700">Arrival</p>
                  </div>
                </div>
              </div>
              
              <div className="pt-2 flex items-center gap-4">
                <p className="text-xs flex items-center text-amber-700">
                  <User size={12} className="mr-1" />
                  {ticket.passengers} {ticket.passengers === 1 ? 'Passenger' : 'Passengers'}
                </p>
                
                <Badge variant="outline" className="text-xs capitalize border-amber-300 text-amber-800">
                  {getClassLabel(ticket.class)}
                </Badge>
              </div>
            </div>
          </div>
          
          <div className="col-span-12 md:col-span-3 lg:col-span-2 flex md:justify-end items-end">
            <Button variant="outline" size="sm" className="w-full md:w-auto border-amber-300 text-amber-800 hover:bg-amber-100">
              View
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TicketCard;
