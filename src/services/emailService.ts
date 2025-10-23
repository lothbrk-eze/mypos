import emailjs from '@emailjs/browser';

// EmailJS configuration
// You need to replace these with your actual EmailJS credentials
// You can also use environment variables: import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_f5ysmxh';
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_zn1lxn9';
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'fm22xbY5U5AkcrACG';

// Initialize EmailJS
emailjs.init(EMAILJS_PUBLIC_KEY);

export interface OrderData {
  product_name: string;
  product_cost: string;
  product_description: string;
  product_image: string;
  customer_email: string;
  customer_name: string;
  customer_phone?: string;
  order_date: string;
  timestamp: number;
  payment_method?: string;
}

export const sendOrderNotification = async (orderData: OrderData): Promise<boolean> => {
  try {
    // Prepare template parameters for EmailJS
    const templateParams = {
      to_email: import.meta.env.VITE_OWNER_EMAIL || 'ezekielkiprop101@gmail.com', // Replace with your email address
      to_name: 'Store Owner',
      from_name: orderData.customer_name,
      from_email: orderData.customer_email,
      customer_phone: orderData.customer_phone || 'N/A',
      product_name: orderData.product_name,
      product_cost: orderData.product_cost,
      product_description: orderData.product_description,
      product_image: orderData.product_image,
      order_date: orderData.order_date,
      message: `New order from ${orderData.customer_name} (${orderData.customer_email}, ${orderData.customer_phone || 'No phone'}) for ${orderData.product_name} at ${orderData.product_cost}. Product description: ${orderData.product_description}. Payment method: ${orderData.payment_method === 'mpesa' ? 'M-Pesa' : 'On Delivery/Pick at Shop'}`
    };

    // Send email using EmailJS
    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams
    );

    console.log('Email sent successfully:', response);
    return true;
  } catch (error) {
    console.error('Failed to send email:', error);
    return false;
  }
};

// Sends a minimal test email to verify EmailJS config end-to-end.
// Returns true on success, false otherwise.
export const sendTestOrderEmail = async (overrideToEmail?: string): Promise<{ ok: boolean; detail?: any }> => {
  try {
    const now = new Date();
    const testData: OrderData = {
      product_name: 'TEST PRODUCT',
      product_cost: 'KES 1234',
      product_description: 'This is a test email to verify EmailJS setup',
      product_image: 'https://via.placeholder.com/300x200?text=Test',
      customer_email: 'guest@example.com',
      customer_name: 'Test Sender',
      order_date: now.toISOString(),
      timestamp: now.getTime()
    };

    const templateParams = {
      to_email: overrideToEmail || import.meta.env.VITE_OWNER_EMAIL || 'ezekielkiprop101@gmail.com',
      to_name: 'Store Owner',
      from_name: testData.customer_name,
      from_email: testData.customer_email,
      customer_phone: 'N/A',
      product_name: testData.product_name,
      product_cost: testData.product_cost,
      product_description: testData.product_description,
      product_image: testData.product_image,
      order_date: testData.order_date,
      message: `TEST: ${testData.product_name} at ${testData.product_cost} — ${now.toLocaleString()}`
    };

    const response = await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams
    );

    return { ok: true, detail: response };
  } catch (error) {
    console.error('Test email failed:', error);
    return { ok: false, detail: error };
  }
};

// Alternative method using a simple webhook (if you prefer not to use EmailJS)
export const sendOrderNotificationWebhook = async (orderData: OrderData): Promise<boolean> => {
  try {
    // Replace this URL with your actual webhook URL
    // You can use services like:
    // - webhook.site (for testing)
    // - Zapier webhooks
    // - Your own backend endpoint
    const webhookUrl = import.meta.env.VITE_WEBHOOK_URL || 'https://webhook.site/your-unique-webhook-url';
    
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ...orderData,
        notification_type: 'new_order',
        subject: `New Order: ${orderData.product_name}`,
        body: `Customer ${orderData.customer_name} (${orderData.customer_email}) has ordered ${orderData.product_name} for ${orderData.product_cost}`
      })
    });

    return response.ok;
  } catch (error) {
    console.error('Failed to send webhook notification:', error);
    return false;
  }
};
