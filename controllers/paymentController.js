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
    console.log(amount, currency, receipt,"req.body res");
    const options = {
      amount: amount * 100, // Amount in paise
      currency,
      receipt,
      payment_capture: 1,
      method: 'upi'
    };
    console.log(options,"options");

    const order = await razorpay.orders.create(options);
        console.log('Order created successfully:', order);
     return res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}; 