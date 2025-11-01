// Import required modules
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Create Express app
const app = express();
app.use(cors());
app.use(express.json());

// ✅ Import Routes
const expenseRoutes = require('./routes/expenseRoutes');
const userRoutes = require('./routes/userRoutes'); // optional

// ✅ Use Routes
app.use('/api/expenses', expenseRoutes);
app.use('/api/users', userRoutes); // optional

// ✅ Connect to MongoDB Atlas using .env variable
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected to Atlas'))
  .catch(err => console.log('❌ MongoDB connection error:', err));

// Default route
app.get('/', (req, res) => {
  res.send('Expense Tracker API is running...');
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
