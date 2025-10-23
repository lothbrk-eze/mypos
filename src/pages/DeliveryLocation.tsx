// ✅ DeliveryLocation.tsx
import React, { useState, useEffect, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft } from "lucide-react";
import { sendOrderNotification } from "@/services/emailService";
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css"; // ✅ Must be imported globally or here

// ✅ Fix default Leaflet marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

// ✅ Default map center: Nairobi
const defaultCenter = { lat: -1.286389, lng: 36.817223 };

interface LocationMarkerProps {
  onSelect: (lat: number, lng: number) => void;
  position: { lat: number; lng: number } | null;
}

const LocationMarker: React.FC<LocationMarkerProps> = ({ onSelect, position }) => {
  const map = useMap();

  useEffect(() => {
    map.invalidateSize();
  }, [map]);

  useMapEvents({
    click(e) {
      onSelect(e.latlng.lat, e.latlng.lng);
    },
  });

  return position ? <Marker position={position} /> : null;
};

const DeliveryLocation: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // If location.state missing, provide safe defaults
  const { product, deliveryType, customerPhone, customerPhoneType } = location.state || {};

  const [address, setAddress] = useState("");
  const [markerPosition, setMarkerPosition] = useState<{ lat: number; lng: number } | null>(
    defaultCenter
  );
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const imageBase = "https://bombadir.pythonanywhere.com/static/images/";

  const handleMapClick = useCallback((lat: number, lng: number) => {
    setMarkerPosition({ lat, lng });
  }, []);

  const handleConfirmOrder = async () => {
    try {
      setError("");
      setSuccess("");
      setLoading(true);

      if (!address.trim() && !markerPosition) {
        throw new Error("Please enter a delivery address or click on the map.");
      }

      const orderData = {
        product_name: product?.product_name || "Unknown Product",
        product_cost: product?.product_cost || "N/A",
        product_description: product?.product_description || "No description provided.",
        product_image: product?.product_photo
          ? imageBase + product.product_photo
          : "https://via.placeholder.com/150",
        customer_email: "guest@example.com",
        customer_name: "Guest User",
        customer_phone: customerPhone || "N/A",
        delivery_address:
          address.trim() || `Lat: ${markerPosition?.lat}, Lng: ${markerPosition?.lng}`,
        order_date: new Date().toISOString(),
        timestamp: Date.now(),
        payment_method: "on-delivery",
      };

      const emailSent = await sendOrderNotification(orderData);
      if (emailSent) {
        setSuccess("Your order was successfully placed!");
        navigate("/", { state: { orderSuccess: true } });
      } else {
        setError("Order placed, but email notification failed.");
      }
    } catch (e: any) {
      setError(e.message || "An error occurred while placing the order.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-6">
      <div className="container mx-auto px-4 max-w-2xl">
        {/* Back button */}

        <div className="mb-4">
          <Button variant="outline" onClick={() => navigate(-1)} className="mb-3 text-sm">
            <ArrowLeft className="mr-1 h-4 w-4" /> Back
          </Button>
          <h1 className="text-2xl font-bold">Confirm Delivery Location</h1>
        </div>

        {/* Order Summary */}
        <Card className="mb-4">
          <CardHeader>
            <CardTitle>Order Summary</CardTitle>
          </CardHeader>
          <CardContent className="flex gap-3 items-start">
            <img
              src={
                product?.product_photo
                  ? imageBase + product.product_photo
                  : "https://via.placeholder.com/100"
              }
              alt={product?.product_name || "Product"}
              className="w-24 h-24 rounded object-cover"
            />
            <div>
              <div className="font-semibold text-base">{product?.product_name || "Unnamed"}</div>
              <div className="text-xs text-muted-foreground">
                {product?.product_description || "No description."}
              </div>
              <div className="text-lg font-bold mt-1">{product?.product_cost || "N/A"}</div>
            </div>
          </CardContent>
        </Card>

        {/* Delivery Details */}
        <Card className="mb-4">
          <CardHeader>
            <CardTitle>Delivery Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <Label htmlFor="address">Delivery Address</Label>
              <Input
                id="address"
                placeholder="Enter delivery address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
              />
            </div>

            {/* OpenStreetMap Map */}
            <div className="mt-4">
              <Label>Select Location on Map (Optional)</Label>
              <div style={{ height: "400px", width: "100%" }}>
                <MapContainer
                  center={markerPosition || defaultCenter}
                  zoom={13}
                  style={{ height: "100%", width: "100%" }}
                  className="rounded-lg overflow-hidden"
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a>'
                  />
                  <LocationMarker onSelect={handleMapClick} position={markerPosition} />
                </MapContainer>
              </div>
            </div>

            {error && <div className="bg-red-50 text-red-700 text-xs p-2 rounded">{error}</div>}
            {success && (
              <div className="bg-green-50 text-green-700 text-xs p-2 rounded">{success}</div>
            )}
          </CardContent>
        </Card>

        <Button
          className="w-full bg-green-600 hover:bg-green-700 text-white"
          onClick={handleConfirmOrder}
          disabled={loading}
        >
          {loading ? "Confirming..." : "Confirm Location & Place Order"}
        </Button>
      </div>
    </div>
  );
};

export default DeliveryLocation;
