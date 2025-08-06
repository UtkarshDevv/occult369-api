import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import numerologyRoutes from './routes/numerology.js';
import razorpayRoutes from './routes/razorpay.js';
import errorMiddleware from './middlewares/errorMiddleware.js';
import downloadRoute from './routes/download.js'
import path from 'path';



dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());
app.use('/pdfs',express.static(path.join(process.cwd(),'services', 'pdfReports')))

app.use((req,res,next)=>{
  console.log(req.url);
  next();
})

app.use('/',(req,res,next)=>{

  res.send('Welcome to Occult369!!');
  next();
})

app.use('/api/numerology', numerologyRoutes);

app.use('/api/razorpay', razorpayRoutes);

app.use('/api/download', downloadRoute);


app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;
// const HOST = '0.0.0.0'; // Listen on all network interfaces
app.listen(PORT, () => {
  console.log(`Server running on http://:${PORT}`);
});