import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '@/store'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { removeFromCart, updateQuantity, clearCart } from '@/store/cartSlice'
import { useNavigate } from 'react-router-dom'

const Cart = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const items = useSelector((state: RootState) => Object.values(state.cart.items))
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const imagepathPrefix = "" // images in cart are already full URLs if provided

  const mapCartItemToProduct = (item: any) => ({
    id: item.id,
    product_name: item.name,
    product_cost: item.price,
    product_description: "",
    product_photo: item.imageUrl || "",
    category: "",
  })

  const handleOrder = (item: any) => {
    const product = mapCartItemToProduct(item)
    const user = localStorage.getItem('user')
    if (!user) {
      navigate('/signin', { state: { fromPath: '/order', product } })
      return
    }
    navigate('/order', { state: { product } })
  }

  if (items.length === 0) {
    return (
      <section className="py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold mb-4">Your cart is empty</h2>
          <p className="text-muted-foreground mb-6">Browse products and add items to your cart.</p>
          <Button asChild>
            <a href="/">Continue Shopping</a>
          </Button>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16">
      <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <Card key={item.id}>
              <CardContent className="p-4 flex items-center gap-4">
                {item.imageUrl && (
                  <img src={item.imageUrl} alt={item.name} className="w-20 h-20 object-cover rounded" />
                )}
                <div className="flex-1">
                  <div className="font-semibold">{item.name}</div>
                  <div className="text-muted-foreground">${item.price.toFixed(2)}</div>
                </div>
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    min={1}
                    value={item.quantity}
                    onChange={(e) => dispatch(updateQuantity({ id: item.id, quantity: Number(e.target.value) }))}
                    className="w-20"
                  />
                  <Button onClick={() => handleOrder(item)}>Order</Button>
                  <Button variant="outline" onClick={() => dispatch(removeFromCart({ id: item.id }))}>Remove</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <div>
          <Card>
            <CardContent className="p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-semibold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-semibold">Calculated at checkout</span>
              </div>
              <div className="border-t pt-3 flex justify-between">
                <span className="text-lg font-bold">Total</span>
                <span className="text-lg font-bold">${subtotal.toFixed(2)}</span>
              </div>
              <Button className="w-full" disabled={items.length === 0} onClick={() => items.length > 0 && handleOrder(items[0])}>Order</Button>
              <Button variant="ghost" className="w-full" onClick={() => dispatch(clearCart())}>Clear Cart</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default Cart


