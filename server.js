require('dotenv').config(); // Load environment variables from .env

const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;


const Stripe = require("stripe");


const stripe = Stripe(process.env.STRIPE_SECRET_KEY);
app.use(express.json());
const cors = require("cors");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const jwt = require("jsonwebtoken");
const helmet = require("helmet"); // Optional security middleware

const JWT_SECRET = process.env.JWT_SECRET || "MySecureDevelopmentSecret";
const MONGODB_URI = process.env.MONGODB_URI;

app.use(helmet()); // Add security headers (optional)

// ----------------------------------------------------
// AUTHENTICATION MIDDLEWARE
// ----------------------------------------------------
const auth = (req, res, next) => {
  const token = req.header("x-auth-token");

  if (!token) {
    return res.status(401).json({ message: "No token, authorization denied." });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET);

    req.user = decoded.user;
    next();
  } catch (e) {
    res.status(401).json({ message: "Token is not valid." });
  }
};

// ----------------------------------------------------
// MIDDLEWARE
// ----------------------------------------------------
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "x-auth-token"],
  })
);

// Basic Test Route
app.get("/", (req, res) => {
  res.send("ResearchMDAcedemy Backend is running on Express.");
});

// ----------------------------------------------------
// MONGODB ATLAS CONNECTION SETUP
// ----------------------------------------------------
mongoose
  .connect(MONGODB_URI, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => {
    console.log("MongoDB connected successfully!");
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });

// ----------------------------------------------------
// USER ROUTES (Mongoose with Hashing)
// ----------------------------------------------------

// Route: POST /api/users/register
app.post("/api/users/register", async (req, res) => {
  const { name, email, password,phone } = req.body;

  try {
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ message: "User already exists" });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    user = new User({
      name,
      email,
      password: hashedPassword,
      phone
    });

    await user.save();

    const payload = {
      user: {
        id: user.id,
      },
    };

    jwt.sign(payload, JWT_SECRET, { expiresIn: "5h" }, (err, token) => {
      if (err) {
        console.error('JWT Sign Error (Register):', err.stack || err);
        return res.status(500).json({ message: "Token creation failed." });
      }

      res.status(201).json({
        message: `Success! User ${name} registered.`,
        token: token,
      });
    });
  } catch (err) {
    console.error("Registration Error:", err.message);
    res.status(500).json({ message: "Server error during registration." });
  }
});

// Route: POST /api/users/login
app.post("/api/users/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    let user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid Credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid Credentials" });
    }

    const payload = {
      user: {
        id: user.id,
      },
    };

    jwt.sign(payload, JWT_SECRET, { expiresIn: "5h" }, (err, token) => {
      if (err) {
        console.error('JWT Sign Error (Login):', err.stack || err);
        return res.status(500).json({ message: "Token creation failed." });
      }

      res.json({ token });
    });
  } catch (err) {
    console.error("Login Error:", err.message);
    res.status(500).json({ message: "Server error during login." });
  }
});

// ----------------------------------------------------
// AUTHENTICATION AND USER DATA ROUTE (Protected)
// ----------------------------------------------------
app.get("/api/auth/user", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ message: "Server error" });
  }
});

// ----------------------------------------------------
// STRIPE PAYMENT INTENT ROUTE
// ----------------------------------------------------

app.post('/api/payment-status',auth, async (req, res) => {
 

  try {
    const userId = req.user.id;  

    const { courseId } = req.body;
    if (!courseId) {
      return res.status(400).json({ message: "Missing courseId" });
    }
    // Try updating existing course paid status
    const updateResult = await User.updateOne(
      { _id: userId, 'paidCourses.courseId': courseId },
      { $set: { 'paidCourses.$.paymentStatus': 'paid' } }
    );

    // If course not yet added, push new entry
    if (updateResult.matchedCount === 0 || updateResult.n === 0) {
      await User.updateOne(
        { _id: userId },
        { $push: { paidCourses: { courseId, paymentStatus: 'paid', completedModules: [] } } }
      );
    }

    res.status(200).json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error updating payment status' });
  }
});

// Your other middlewares and routes...

app.listen(process.env.PORT || 3000, () => {
  console.log('Server running...');
});

// Route to update module completion for a course
app.post('/api/users/completeModule', auth, async (req, res) => {
  const { userId, courseId, moduleNumber } = req.body;

  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    let courseEntry = user.paidCourses.find(pc => pc.courseId === courseId);
    if (!courseEntry) return res.status(400).json({ message: 'Course not found in user paid courses' });

    if (!courseEntry.completedModules.includes(moduleNumber)) {
      courseEntry.completedModules.push(moduleNumber);
      await user.save();
    }

    res.status(200).json({ success: true, completedModules: courseEntry.completedModules });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error updating module completion' });
  }
});

// Route to fetch user's course progress and payment status
app.get('/api/users/courseStatus', auth, async (req, res) => {
  const { userId, courseId } = req.query;

  try {
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });

    let courseEntry = user.paidCourses.find(pc => pc.courseId === parseInt(courseId));
    if (!courseEntry) {
      return res.json({ paymentStatus: 'pending', completedModules: [] });
    }

    res.json({
      paymentStatus: courseEntry.paymentStatus,
      completedModules: courseEntry.completedModules
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching course status' });
  }
});
app.post("/api/payments/create-payment-intent", async (req, res) => {
  const { amount, currency } = req.body; 
  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency,
    });
    res.json({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    console.error("Payment Intent Error:", error);
    res.status(500).json({ error: "Failed to create payment intent" });
  }
});

