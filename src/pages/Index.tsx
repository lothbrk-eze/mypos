import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import FeaturedProducts from "@/components/FeaturedProducts";
import CTASection from "@/components/CTASection";
import { useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'

import { Toaster } from "@/components/ui/toaster"

const Index = () => {
  const location = useLocation()
  const navigate = useNavigate()
  useEffect(() => {
    if (location.state?.orderSuccess) {
      toast.success("Your order has been received! You will receive a message when it's ready.")
      // clear the state so it doesn't show again on back/refresh
      navigate(location.pathname, { replace: true, state: {} })
    }
  }, [location, navigate])

  const testToast = () => {
    toast.success("Test notification - if you see this, toasts are working!")
  }

  return (
    <div className="min-h-screen bg-background">
      
      <Categories />
      <FeaturedProducts />
      <CTASection />
      <Toaster />
     
    </div>
  );
};

export default Index;
