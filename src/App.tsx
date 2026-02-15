
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage";
import SearchPage from "./pages/SearchPage";
import BookingPage from "./pages/BookingPage";
import ProfilePage from "./pages/ProfilePage";
import LoginPage from "./pages/LoginPage";
import NotFound from "./pages/NotFound";
import Index from "./pages/Index";
import BusSearchPage from "./pages/BusSearchPage";
import BusBookingPage from "./pages/BusBookingPage";
import FoodOrderPage from "./pages/FoodOrderPage";
import FoodMenuPage from "./pages/FoodMenuPage";
import FoodCartPage from "./pages/FoodCartPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/home" element={<HomePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/booking/:trainId" element={<BookingPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/bus/search" element={<BusSearchPage />} />
          <Route path="/bus/booking/:busId" element={<BusBookingPage />} />
          <Route path="/food" element={<FoodMenuPage />} />
          <Route path="/food/order/:itemId" element={<FoodOrderPage />} />
          <Route path="/food/cart" element={<FoodCartPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
