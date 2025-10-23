import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios'; // optional if you'll make API calls
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ArrowLeft } from 'lucide-react';
import { Toast } from '@radix-ui/react-toast';
import { sendOrderNotification } from '@/services/emailService';
import Order from './Order';

const UnifiedCheckout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const product = location.state?.product;

  const imagepath = "https://bombadir.pythonanywhere.com/static/images/";
  const [deliveryType, setDeliveryType] = useState('');
  const [paymentOption, setPaymentOption] = useState('mpesa');
  const [phone, setPhone] = useState('');
  const [phoneType, setPhoneType] = useState('');
  const [loading, setLoading] = useState('');
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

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

  const handleComplete = async (e) => {
    e.preventDefault();
    setLoading("Please wait...");
    setSuccess("");
    setError("");

    try {
      // Validate delivery selection
      if (!deliveryType) throw new Error("Please select a delivery method");
      if (!phone.trim()) throw new Error("Please enter your phone number");
      if (!phone.match(/^(\+254|254|0)?[17]\d{8}$/)) throw new Error("Invalid Kenyan phone number");

      const isScreenProtector = String(product.product_name || "")
        .toLowerCase()
        .includes("screen") &&
        String(product.product_name || "")
          .toLowerCase()
          .includes("protector");

      if (isScreenProtector && !phoneType.trim()) {
        throw new Error("Please enter your phone model/type");
      }

      // Simulate order sending delay
      await new Promise((res) => setTimeout(res, 1000));

      if (paymentOption === "mpesa") {
        setLoading("");
        navigate("/mpesa-payment", { state: { product, deliveryType } });
        return;
      }

      if (deliveryType === "door-to-door") {
        setLoading("");
        navigate("/delivery-location", {
          state: { product, deliveryType, customerPhone: phone, customerPhoneType: phoneType },
        });
        return;
      }

      // Pick-at-shop logic (send notification)
      const orderData = {
        product_name: product.product_name,
        product_cost: product.product_cost,
        product_description: product.product_description,
        product_image: imagepath + product.product_photo,
        customer_email: "guest@example.com",
        customer_name: "Guest User",
        customer_phone: phone.trim(),
        payment_method: paymentOption,
        order_date:"today",
        timestamp: "0000", // CHANGED FROM order_date to timestamp
      };

      const emailSent = await sendOrderNotification(orderData);
      setLoading("");
      if (emailSent) {
        setSuccess("✅ Your order has been successfully received!");
      } else {
        setError("⚠️ Order placed but notification failed.");
      }
    } catch (err) {
      setLoading("");
      setError(err.message || "Something went wrong.");
    }
  };

  return (
    <div className="container mx-auto max-w-xl py-6 px-4">
      <Button variant="outline" onClick={() => navigate(-1)} className="mb-3 text-sm">
        <ArrowLeft className="mr-1 h-4 w-4" /> Back
      </Button>

      <Card className="mb-4">
        <CardHeader>
          <CardTitle>Checkout</CardTitle>
        </CardHeader>
        <CardContent>
          <img
            src={imagepath + product.product_photo}
            alt={product.product_name}
            className="w-32 h-32 object-cover rounded mb-3"
          />
          <p className="font-semibold">{product.product_name}</p>
          <p>{product.product_cost}</p>
        </CardContent>
      </Card>

      <form onSubmit={handleComplete}>
        <Card className="mb-4">
          <CardHeader>
            <CardTitle>Delivery Method</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <label>
              <input
                type="radio"
                name="delivery"
                value="door-to-door"
                checked={deliveryType === "door-to-door"}
                onChange={(e) => setDeliveryType(e.target.value)}
              />{" "}
              Door to Door
            </label>
            <label>
              <input
                type="radio"
                name="delivery"
                value="pick-at-shop"
                checked={deliveryType === "pick-at-shop"}
                onChange={(e) => setDeliveryType(e.target.value)}
              />{" "}
              Pick at Shop
            </label>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Payment Method</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Label>Phone Number</Label>
            <Input
              type="tel"
              placeholder="07XXXXXXXX or +254XXXXXXXXX"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />

            {String(product.product_name || "").toLowerCase().includes("screen") &&
              String(product.product_name || "").toLowerCase().includes("protector") && (
                <>
                  <Label>Phone Type</Label>
                  <Input
                    type="text"
                    placeholder="e.g., Samsung A14"
                    value={phoneType}
                    onChange={(e) => setPhoneType(e.target.value)}
                  />
                </>
              )}

            <label>
              <input
                type="radio"
                name="payment"
                value="mpesa"
                checked={paymentOption === "mpesa"}
                onChange={(e) => setPaymentOption(e.target.value)}
              />{" "}
              Pay via M-Pesa
            </label>
            <label>
              <input
                type="radio"
                name="payment"
                value="on-delivery"
                checked={paymentOption === "on-delivery"}
                onChange={(e) => setPaymentOption(e.target.value)}
              />{" "}
              Pay on Delivery / Pick at Shop
            </label>

            {/* ✅ Notification Messages */}
            {loading && <h2 className="text-yellow-600 font-semibold">{loading}</h2>}
            {success && (
              <div className="text-center">
                <h2 className="text-green-600 font-semibold mb-4">{success}</h2>
                <Button 
                  onClick={() => navigate('/')} 
                  className="bg-green-600 hover:bg-green-700 text-white"
                >
                  Continue Shopping
                </Button>
              </div>
            )}
            {error && <h2 className="text-red-600 font-semibold">{error}</h2>}

            {!success && (
              <Button type="submit" className="w-full bg-green-600 hover:bg-green-700 text-white">
                Complete Order
              </Button>
            )}
          </CardContent>
        </Card>
      </form>
    </div>
  );
};

export default UnifiedCheckout;
