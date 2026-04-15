const express = require("express");
const cors = require("cors");
const Razorpay = require("razorpay");

const app = express();
app.use(cors());
app.use(express.json());

// 🔑 Razorpay keys
const razorpay = new Razorpay({
  key_id: "rzp_test_SdV7NlDJyzSOu8",
  key_secret: "hgt7f5P925RjPfMcM3RPuvqi"
});

// ✅ Create Order API
app.post("/create-order", async (req, res) => {
  try {
    const options = {
      amount: 2500, // ₹25
      currency: "INR",
      receipt: "receipt_" + Date.now()
    };

    const order = await razorpay.orders.create(options);
    res.json(order);
  } catch (err) {
    console.log(err);
   res.status(500).json({
  error: "Error creating order",
  details: err.message
});
  }
});

app.listen(5000, () => {
  console.log("🚀 Server running on http://localhost:5000");
});