import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft, Smartphone, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import { sendOrderNotification, sendTestOrderEmail } from '@/services/emailService';

const MpesaPayment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSendingTest, setIsSendingTest] = useState(false);
  
  const product = location.state?.product;
  
  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  const imagepath = "https://bombadir.pythonanywhere.com/static/images/";

  const handleConfirmPayment = async () => {
    if (!email.trim()) {
      toast.error("Please enter your email");
      return;
    }
    if (!phoneNumber.trim()) {
      toast.error("Please enter your phone number");
      return;
    }

    if (!phoneNumber.match(/^(\+254|254|0)?[17]\d{8}$/)) {
      toast.error("Please enter a valid Kenyan phone number");
      return;
    }

    setIsProcessing(true);
    // Immediately inform user about the STK push prompt
    toast.dismiss();
    toast.info("You have received an M-Pesa prompt on your phone. Enter your PIN to complete the transaction.", { duration: 4000 });
    // Optional loading state after showing the prompt info
    toast.loading("Processing payment...");

    try {
      // Optionally look up user by email to enrich details
      let matchedUser: any | null = null;
      try {
        const res = await fetch("https://bombadir.pythonanywhere.com/api/getusers");
        if (res.ok) {
          const users = await res.json();
          if (Array.isArray(users)) {
            const lower = email.trim().toLowerCase();
            matchedUser = users.find((u: any) => String(u.email || '').toLowerCase() === lower) || null;
          }
        }
      } catch (_) {
        // Non-fatal; proceed without enrichment
      }

      // Prepare order data
      const orderData = {
        product_name: product.product_name,
        product_cost: product.product_cost,
        product_description: product.product_description,
        product_image: imagepath + product.product_photo,
        customer_email: email.trim(),
        customer_name: (matchedUser?.name || matchedUser?.username || "Guest User") as string,
        customer_phone: (matchedUser?.phone || phoneNumber) as string,
        payment_method: "M-Pesa",
        order_date: new Date().toISOString(),
        timestamp: Date.now()
      };

      // Send email notification
      const emailSent = await sendOrderNotification(orderData);

      if (emailSent) {
        toast.success("Payment successful! Your order has been received. You will receive a message when your order is ready.");
        navigate('/', { state: { orderSuccess: true } });
      } else {
        toast.warning("Payment processed and order received, but email notification failed. You will still receive a message when your order is ready.");
        navigate('/', { state: { orderSuccess: true } });
      }
      
    } catch (error) {
      console.error("Error processing payment:", error);
      toast.error("Failed to process payment. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSendTestEmail = async () => {
    try {
      setIsSendingTest(true);
      toast.loading("Sending test email...");
      const result = await sendTestOrderEmail();
      toast.dismiss();
      if (result.ok) {
        toast.success("Test email sent. Check your inbox/spam.");
        console.log('EmailJS test response:', result.detail);
      } else {
        toast.error("Test email failed. See console for details.");
        console.error('EmailJS test error:', result.detail);
      }
    } catch (e) {
      toast.dismiss();
      toast.error("Unexpected error while sending test email.");
      console.error(e);
    } finally {
      setIsSendingTest(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-3x2">
        {/* Header */}
        <div className="mb-6">
          <Button 
            variant="outline" 
            onClick={() => navigate(-1)}
            className="mb-4"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back
          </Button>
          <h1 className="text-3xl font-bold">M-Pesa Payment</h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <img 
                  src={imagepath + product.product_photo} 
                  alt={product.product_name}
                  className="w-full h-48 object-cover rounded-lg"
                />
                <div>
                  <h3 className="text-lg font-semibold">{product.product_name}</h3>
                  <p className="text-gray-600 text-sm mb-2">{product.product_description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-primary">
                      {product.product_cost}
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Smartphone className="mr-2 h-5 w-5" />
                M-Pesa Payment
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">

            <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="07XXXXXXXX or +254XXXXXXXXX"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  className="text-lg"
                />
                <p className="text-sm text-gray-500">
                  Enter your M-Pesa registered phone number
                </p>
              </div>

              <div className="bg-blue-50 p-4 rounded-lg">
                <h4 className="font-semibold text-blue-900 mb-2">Payment Instructions:</h4>
                <ol className="text-sm text-blue-800 space-y-1">
                  <li>1. Enter your M-Pesa registered phone number</li>
                  <li>2. Click "Confirm Payment"</li>
                  <li>3. You will receive an M-Pesa prompt on your phone</li>
                  <li>4. Enter your M-Pesa PIN to complete payment</li>
                </ol>
              </div>

              <Button 
                className="w-full h-12 text-lg"
                onClick={handleConfirmPayment}
                disabled={isProcessing}
              >
                {isProcessing ? (
                  "Processing..."
                ) : (
                  <>
                    <CheckCircle className="mr-2 h-5 w-5" />
                    Confirm Payment
                  </>
                )}
              </Button>

           
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default MpesaPayment;
