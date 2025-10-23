import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft } from 'lucide-react';
import { sendOrderNotification } from '@/services/emailService';
import { toast } from 'sonner';

const Order = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;
  // set different modes of posting data
  const [loading, setLoading] = useState('');
  const [success, setSuccess] = useState('');



  const [deliveryType, setDeliveryType] = useState<'door-to-door' | 'pick-at-shop' | undefined>(undefined);
  const [paymentOption, setPaymentOption] = useState<'mpesa' | 'on-delivery'>('mpesa');
  const [phone, setPhone] = useState<string>('');
  const [phoneType, setPhoneType] = useState<string>('');
  const [error, setError] = useState<string>('');

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-xl font-bold mb-3">Product not found</h1>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  const imagepath = "https://bombadir.pythonanywhere.com/static/images/";

  const handleContinue = async () => {
    try {
      setError('');
      if (!deliveryType) throw new Error('Please select a delivery option');

      // Require phone for on-delivery flows
      if (paymentOption === 'on-delivery') {
        if (!phone.trim()) throw new Error('Please enter your phone number');
        if (!phone.match(/^(\+254|254|0)?[17]\d{8}$/)) throw new Error('Please enter a valid Kenyan phone number');
        const isScreenProtector = String(product.product_name || '').toLowerCase().includes('screen') && String(product.product_name || '').toLowerCase().includes('protector');
        if (isScreenProtector && !phoneType.trim()) throw new Error('Please enter your phone model/type for the screen protector');
      }

      if (paymentOption === 'mpesa') {
        // For both delivery types, proceed to M-Pesa page
        navigate('/mpesa-payment', { state: { product, deliveryType } });
        return;
      }

      // On-delivery flows
      if (deliveryType === 'door-to-door') {
        navigate('/delivery-location', { state: { product, deliveryType, customerPhone: phone.trim(), customerPhoneType: phoneType.trim() } });
      } else {
        // pick-at-shop: finalize order immediately (send email notification)
        const isScreenProtector = String(product.product_name || '').toLowerCase().includes('screen') && String(product.product_name || '').toLowerCase().includes('protector');
        const descriptionWithType = (isScreenProtector && phoneType.trim())
          ? `${product.product_description} | Phone type: ${phoneType.trim()}`
          : product.product_description;
        const orderData = {
          product_name: product.product_name,
          product_cost: product.product_cost,
          product_description: descriptionWithType,
          product_image: imagepath + product.product_photo,
          customer_email: 'guest@example.com',
          customer_name: 'Guest User',
          customer_phone: phone.trim(),
          order_date: new Date().toISOString(),
          timestamp: Date.now(),
          payment_method: 'on-delivery',
        };
        const emailSent = await sendOrderNotification(orderData);
        if (emailSent) {
          toast.success('Your order has been successfully placed. You will receive a message when the order is ready.');
          navigate('/', { state: { orderSuccess: true } });
        } else {
          throw new Error('Order placed, but email notification failed.');
        }
      }
    } catch (e: any) {
      setError(e?.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="container mx-auto px-3 max-w-3x2">
        <div className="mt-1">
          <Button variant="outline" onClick={() => navigate(-1)} className="mb-3 text-sm">
            <ArrowLeft className="mr-1 h-4 w-4" />
            Back
          </Button>
          <h1 className="text-2xl font-bold">Order Options</h1>
         
        </div>
        <section className='row'>
        <Card className="mb-4 col-md-4">
          <CardHeader className="py-3 px-4">
            <CardTitle className="text-lg">Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="p-4">
            <div className="flex gap-3 items-start">
              <img src={imagepath + product.product_photo} alt={product.product_name} className="w-24 h-24 object-cover rounded" />
              <div className="flex-1">
                <div className="font-semibold text-base">{product.product_name}</div>
                <div className="text-xs text-muted-foreground line-clamp-2">{product.product_description}</div>
                <div className="mt-1 flex items-center justify-between">
                  <div className="text-lg font-bold text-primary">{product.product_cost}</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
       
        <Card className="mb-4 col-md-4" >
          <CardHeader className="py-3 px-4">
            <CardTitle className="text-lg">Choose Delivery Method</CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-3">
            <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer text-sm">
              <input type="radio" name="delivery" value="door-to-door" checked={deliveryType === 'door-to-door'} onChange={() => setDeliveryType('door-to-door')} />
              <div>
                <div className="font-semibold">Door to Door Delivery</div>
                <div className="text-xs text-muted-foreground">We'll deliver to your location</div>
              </div>
            </label>
            <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer text-sm">
              <input type="radio" name="delivery" value="pick-at-shop" checked={deliveryType === 'pick-at-shop'} onChange={() => setDeliveryType('pick-at-shop')} />
              <div>
                <div className="font-semibold">Pick at Shop</div>
                <div className="text-xs text-muted-foreground">Collect from our store</div>
              </div>
            </label>
          </CardContent>
        </Card>
       
        
        <Card className="mb-4 col-md-4" >
          <CardHeader className="py-3 px-4">
            <CardTitle className="text-lg">Choose Payment Method</CardTitle>
            <h1>{success}</h1>
          <h1>{loading}</h1>
          <h1>{error}</h1>

          </CardHeader>
          <CardContent className="p-4 space-y-3">
            {error ? (<div className="bg-red-50 text-red-700 text-xs rounded p-2">{error}</div>) : null}

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm">Phone Number</Label>
              <Input id="phone" type="tel" placeholder="07XXXXXXXX or +254XXXXXXXXX" value={phone} onChange={(e) => setPhone(e.target.value)} className="h-9 text-sm" />
            </div>
            {String(product.product_name || '').toLowerCase().includes('screen') && String(product.product_name || '').toLowerCase().includes('protector') ? (
              <div className="space-y-2">
                <Label htmlFor="phoneType" className="text-sm">Phone model/type (e.g., iPhone 12 Pro)</Label>
                <Input id="phoneType" type="text" placeholder="Enter your phone model/type" value={phoneType} onChange={(e) => setPhoneType(e.target.value)} className="h-9 text-sm" />
              </div>
            ) : null}

            <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer text-sm">
              <input type="radio" name="payment" value="mpesa" checked={paymentOption === 'mpesa'} onChange={() => setPaymentOption('mpesa')} />
              <div>
                <div className="font-semibold">Pay Now via M-Pesa</div>
                <div className="text-xs text-muted-foreground">Instant mobile money payment</div>
              </div>
            </label>

            <label className="flex items-center gap-2 p-3 border rounded-lg cursor-pointer text-sm">
              <input type="radio" name="payment" value="on-delivery" checked={paymentOption === 'on-delivery'} onChange={() => setPaymentOption('on-delivery')} />
              <div>
                <div className="font-semibold">Pay on Delivery / Pick at Shop</div>
                <div className="text-xs text-muted-foreground">Pay when you receive or collect</div>
              </div>
            </label>
            
            <Button className="w-full h-10 text-base bg-green-600 hover:bg-green-700 text-white" onClick={handleContinue}>
              confirm order
            </Button>
          </CardContent>
        </Card>
        </section>
      </div>
    </div>
  );
};

export default Order;


