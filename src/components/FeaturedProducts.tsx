import { Heart, Star, ArrowRight, ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import axios from "axios"
import React,{ useEffect, useState} from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { useDispatch, useSelector } from 'react-redux'
import { addToCart } from '@/store/cartSlice'
import { toggleFavorite } from '@/store/favoritesSlice'
import type { RootState } from '@/store'
import { toast } from "sonner"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"


const FeaturedProducts = () => {
 // define the three states of getting data
const[loading,setLoading]=useState("")
const[products,setSuccess]=useState([])
const[error,setError]=useState("")

// Navigation hook
const navigate = useNavigate()


// derive search query from URL param `q`
const location = useLocation()
const params = new URLSearchParams(location.search)
const q = (params.get('q') || "").toLowerCase()
// add search functionality
const filteredproducts=products.filter(item=>
  item.product_name.toLowerCase().includes(q) ||
  item.product_description.toLowerCase().includes(q)
)

// currency formatter
const formatCurrency = (value: number) => {
  try {
    return value.toLocaleString('en-KE', { style: 'currency', currency: 'KES', maximumFractionDigits: 0 })
  } catch {
    return `KSh ${Math.round(value).toLocaleString()}`
  }
}

// function to grt products
const getproducts= async() =>{
  setLoading("please wait...")
  try {
    const response=await axios.get("https://bombadir.pythonanywhere.com/api/getproducts")
    setLoading("")
    setSuccess(response.data)
    // console.log(response.data)
    
  } catch (error) {
    setLoading("")
    setError(error.message)
    
  }


}


// call the function
useEffect( ()=>{

  getproducts()

} ,[])

// give path to the image
const imagepath="https://bombadir.pythonanywhere.com/static/images/"
// adding to cart
const dispatch = useDispatch()
const favoriteIds = useSelector((state: RootState) => new Set(Object.keys(state.favorites.items)))
const handleAddToCart = (product: any) => {
  const priceNumber = Number(product.product_cost) || 0
  dispatch(addToCart({
    id: product.id,
    name: product.product_name,
    price: priceNumber,
    imageUrl: imagepath + product.product_photo,
    quantity: 1,
  }))
}
const handleToggleFavorite = (product: any) => {
  dispatch(toggleFavorite({
    id: product.id,
    name: product.product_name,
    imageUrl: imagepath + product.product_photo,
  }))
}

// Handle order button click - show toast and navigate
const handleOrder = (product: any) => {
  const user = localStorage.getItem('user')
  if (!user) {
    toast.info('Please sign in to complete your order', { duration: 2000 })
    navigate('/signin', { state: { fromPath: '/order', product } })
    return
  }
  toast.success('Order started. Choose delivery and payment options', { duration: 1800 })
  navigate('/order', { state: { product } })
}


  return (
    <section className="py-16 mt-2">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h3 className="text-3xl font-bold mb-4">Featured Products</h3>
            <p className="text-muted-foreground">Hand-picked items with the best deals</p>
          </div>
          <Button variant="outline" onClick={() => navigate('/') }>
            View All <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="relative">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              <CarouselItem className="basis-full">
                <div className="p-1">
                  <div className="flex aspect-video items-center justify-center p-6">
                    <video
                      className="d-block w-full h-full object-cover rounded-lg"
                      src="/videos/advert1.mp4"
                      autoPlay
                      muted
                      loop
                      playsInline
                      controls={false}
                      poster="/public/placeholder.svg"
                      style={{ objectFit: 'cover' }}
                    />
                  </div>
                </div>
              </CarouselItem>
              <CarouselItem className="basis-full">
                <div className="p-1">
                  <div className="flex aspect-video items-center justify-center p-6">
                    <img
                      className="d-block w-full h-full object-cover rounded-lg"
                      src="/public/placeholder.svg"
                      alt="Ad Image 1"
                      style={{ filter: 'brightness(0.7)' }}
                    />
                  </div>
                </div>
              </CarouselItem>
              <CarouselItem className="basis-full">
                <div className="p-1">
                  <div className="flex aspect-video items-center justify-center p-6">
                    <img
                      className="d-block w-full h-full object-cover rounded-lg"
                      src="/public/placeholder.svg"
                      alt="Ad Image 2"
                      style={{ filter: 'brightness(0.7)' }}
                    />
                  </div>
                </div>
              </CarouselItem>
            </CarouselContent>
            <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2" />
            <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2" />
          </Carousel>
        </div>


        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, idx) => (
              <Card key={`skeleton-${idx}`} className="overflow-hidden">
                <div className="relative">
                  <AspectRatio ratio={4/3}>
                    <Skeleton className="h-full w-full" />
                  </AspectRatio>
                </div>
                <CardContent className="p-4 space-y-3">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                  <div className="flex items-center justify-between pt-1">
                    <Skeleton className="h-5 w-20" />
                    <Skeleton className="h-8 w-24" />
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredproducts.length === 0 ? (
              <div className="col-span-full text-center text-muted-foreground py-8">
                No products match "{q}".
              </div>
            ) : filteredproducts.map((product) => {
              const priceNumber = Number(product.product_cost) || 0
              const originalPrice = Math.round(priceNumber * 1.15)
              const isFav = favoriteIds.has(String(product.id))
              return (
                <Card key={product.id} className="group overflow-hidden border hover:shadow-md transition-shadow">
                  <div className="relative">
                    <AspectRatio ratio={4/3}>
                      <img 
                        src={imagepath + product.product_photo }
                        alt={product.product_name}
                        className='h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]'
                        loading="lazy"
                      />
                    </AspectRatio>
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="absolute top-2 right-2 bg-background/80 hover:bg-background"
                      onClick={() => handleToggleFavorite(product)}
                    >
                      <Heart className={`h-4 w-4 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
                    </Button>
                    {product.category ? (
                      <Badge className="absolute top-2 left-2 bg-accent text-accent-foreground">
                        {product.category}
                      </Badge>
                    ) : null}
                    <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button className="w-full" size="sm" onClick={() => handleAddToCart(product)}>
                        <ShoppingCart className="h-4 w-4 mr-2" /> Quick add
                      </Button>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <h4 className="font-semibold mb-1 line-clamp-2 min-h-[2.5rem]">{product.product_name}</h4>
                    <div className="flex items-center mb-2 text-muted-foreground">
                      <Star className="h-4 w-4 fill-accent text-accent" />
                      <span className="text-sm ml-1">{product.rating ?? '4.5'}</span>
                      <span className="text-xs ml-2">({product.reviews ?? '120'})</span>
                    </div>
                    <div className="flex items-end justify-between">
                      <div>
                        <span className="text-lg font-bold text-primary">{formatCurrency(priceNumber)}</span>
                        <span className="text-sm text-muted-foreground line-through ml-2">{formatCurrency(originalPrice)}</span>
                      </div>
                    </div>
                    <Button className="w-full mt-3" size="sm" onClick={() => handleAddToCart(product)}>
                      <ShoppingCart className="h-4 w-4 mr-2" /> Add to Cart
                    </Button>
                    <Button className="w-full mt-2" size="sm" variant="outline" onClick={() => handleOrder(product)}>
                      Shop Now
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedProducts;