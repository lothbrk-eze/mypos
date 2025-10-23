import { ShoppingCart, Search, Menu, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Link ,useNavigate, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import type { RootState } from '@/store'
import { useEffect, useState } from 'react'

const Header = () => {
  let navigate=useNavigate()
  const location = useLocation()
  const cartCount = useSelector((state: RootState) =>
    Object.values(state.cart.items).reduce((sum, item) => sum + item.quantity, 0)
  )
  const [currentUser, setCurrentUser] = useState<any>(null)
  const [searchQuery, setSearchQuery] = useState<string>("")
  const [debounceTimer, setDebounceTimer] = useState<number | null>(null)

  useEffect(() => {
    const readUser = () => {
      try {
        const raw = localStorage.getItem('user')
        setCurrentUser(raw ? JSON.parse(raw) : null)
      } catch {
        setCurrentUser(null)
      }
    }
    readUser()
    const onAuthChanged = () => readUser()
    window.addEventListener('storage', onAuthChanged)
    window.addEventListener('user-auth-changed', onAuthChanged as EventListener)
    return () => {
      window.removeEventListener('storage', onAuthChanged)
      window.removeEventListener('user-auth-changed', onAuthChanged as EventListener)
    }
  }, [])

  // Keep local search state in sync with the URL param `q`
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const q = params.get('q') || ""
    setSearchQuery(q)
  }, [location.search])

  const updateQueryParam = (value: string) => {
    const params = new URLSearchParams(location.search)
    if (value) {
      params.set('q', value)
    } else {
      params.delete('q')
    }
    navigate({ pathname: location.pathname, search: params.toString() }, { replace: true })
  }

  const handleSearchChange = (value: string) => {
    setSearchQuery(value)
    // Debounce URL updates to avoid excessive navigation
    if (debounceTimer) {
      window.clearTimeout(debounceTimer)
    }
    const timer = window.setTimeout(() => updateQueryParam(value), 350)
    setDebounceTimer(timer)
  }

  const handleSearchKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      updateQueryParam(searchQuery)
    }
  }

  const handleLogout = () => {
    try {
      localStorage.removeItem('user')
      window.dispatchEvent(new Event('user-auth-changed'))
    } catch {}
    navigate('/')
  }
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border shadow-sm">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
            <Link to="/" className="text-2xl font-bold bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent hover:opacity-80 transition-opacity">
              JulicomShop
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <nav className="flex space-x-6">
              <Link to="/" className="text-foreground hover:text-primary transition-colors font-medium">Home</Link>
              <Link to="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">Categories</Link>
              <Link to="/featured-products" className="text-muted-foreground hover:text-primary transition-colors font-medium">Products</Link>
              <Link to="#" className="text-muted-foreground hover:text-primary transition-colors font-medium">About</Link>
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden sm:flex relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input 
                placeholder="Search products..." 
                className="pl-10 w-64 rounded-md border border-input focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-0"
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                onKeyDown={handleSearchKeyDown}
              />
            </div>
            <Button variant="ghost" size="icon" className="hover:bg-accent/50 transition-colors">
              <Heart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="relative hover:bg-accent/50 transition-colors" onClick={() => navigate('/cart')}>
              <ShoppingCart className="h-5 w-5" />
              <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs bg-primary text-primary-foreground rounded-full animate-bounce-once">
                {cartCount}
              </Badge>
            </Button>
            {currentUser ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground hidden sm:inline">
                  Signed in as {currentUser.name || currentUser.username || currentUser.email}
                </span>
                <Button variant="outline" onClick={handleLogout} className="hover:bg-accent/50 transition-colors">Logout</Button>
              </div>
            ) : (
              <Link to="/signin" className='btn btn-outline-primary fa-user me-2 text-primary hover:text-primary/80 transition-colors'>Signin</Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;