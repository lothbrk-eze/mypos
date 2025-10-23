import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import React, { Suspense } from 'react'; // Import React and Suspense
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Signincomponent from "./components/Signincomponent";
import Signupcomponent from "./components/Signupcomponent";
import FeaturedProducts from "./components/FeaturedProducts";
import Cart from "./pages/Cart";
import Order from "./pages/Order";
import Payment from "./pages/Payment";
import MpesaPayment from "./pages/MpesaPayment";
// import UnifiedCheckout from "./pages/UnifiedCheckout"; // Remove direct import
import Layout from "./components/Layout"; // Import the new Layout component

// Temporary comment to force re-evaluation

const DeliveryLocation = React.lazy(() => import('./pages/DeliveryLocation'));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Suspense fallback={<div>Loading...</div>}>
          <Routes>
            <Route path="/" element={<Layout><Index /></Layout>} />
            <Route path="/cart" element={<Layout><Cart /></Layout>} />
            <Route path="/order" element={<Layout><Order /></Layout>} />
            <Route path="/payment" element={<Layout><Payment /></Layout>} />
            <Route path="/mpesa-payment" element={<Layout><MpesaPayment /></Layout>} />
            {/* <Route path="/delivery" element={<Layout><Delivery /></Layout>} /> */}
            <Route path="/delivery-location" element={<Layout><DeliveryLocation /></Layout>} />
            {/* <Route path="/final-checkout" element={<Layout><FinalCheckout /></Layout>} /> */}
            {/* Unified Checkout removed */}
            {/* <Route path="/final-checkout-pick-at-shop" element={<Layout><FinalCheckoutPickAtShop /></Layout>} /> */}
            {/* <Route path="/final-checkout-door-to-door" element={<Layout><FinalCheckoutDoorToDoor /></Layout>} /> */}
            <Route path="/signin" element={<Signincomponent />} />
            <Route path="/signup" element={<Signupcomponent />} />
            <Route path="/featured-products" element={<Layout><FeaturedProducts/></Layout>} />

            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
