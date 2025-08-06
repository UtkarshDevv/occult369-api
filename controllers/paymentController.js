import dotenv from 'dotenv';
import Razorpay from 'razorpay';

dotenv.config();


const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

// Create an order for UPI payment
export const createOrder = async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt } = req.body;
    const options = {
      amount: amount * 100, // Amount in paise
      currency,
      receipt,
      payment_capture: 1,
      method: 'upi'
    };
    const order = await razorpay.orders.create(options);
    res.json(order);
    console.log('Order created successfully:', order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}; 