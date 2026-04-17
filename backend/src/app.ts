import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import path from 'path';
import { errors } from 'celebrate';

import productRoutes from './routes/product';
import orderRoutes from './routes/order';

import NotFoundError from './errors/not-found-error';
import errorHandler from './middlewares/error-handler';

import { requestLogger, errorLogger } from './middlewares/logger';

const app = express();

app.use(cors());
app.use(express.json());

// подключение MongoDB
mongoose
  .connect('mongodb://127.0.0.1:27017/weblarek')
  .then(() => {
    console.log('MongoDB connected');
  })
  .catch((err) => console.log(err));

app.use(express.static(path.join(__dirname, 'public')));

app.use(requestLogger);

// роуты
app.use('/product', productRoutes);
app.use('/order', orderRoutes);

app.use('*', (req, res, next) => {
  next(new NotFoundError('Маршрут не найден'));
});

app.use(errors());

app.use(errorLogger);

app.use(errorHandler);

app.listen(3000, () => {
  console.log('Listening on port 3000');
});
