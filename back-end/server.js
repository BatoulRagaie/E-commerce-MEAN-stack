const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const cors=require('cors')
const cookieParser = require("cookie-parser");

const connectDB = require('./config/db.config');
//const corsMiddleware = require('./middlewares/cors.middleware');

dotenv.config();
const app = express();
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
app.use(express.json());
app.use(cookieParser());


//app.use(corsMiddleware);
app.use(cors({
  origin: "http://localhost:4200", 
  credentials: true
})); 

connectDB();

app.use('/api/user', require('./routes/user.route'));
app.use('/api/product', require('./routes/product.route'));
app.use('/api/cart', require('./routes/cart.route'));
app.use('/api/order', require('./routes/order.route'));
app.use('/api/testimonial', require('./routes/testimonial.route'));
app.use('/api/contact', require('./routes/contact.route'));
app.use('/api/faq', require('./routes/faq.route'));
app.use('/api/settings', require('./routes/websiteSettings.route'));


app.listen(process.env.PORT, () => console.log(`Server is running on port: ${process.env.PORT}`));