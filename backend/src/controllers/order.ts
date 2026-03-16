import { Request, Response, NextFunction } from 'express';
import { faker } from '@faker-js/faker';
import Product from '../models/product';
import BadRequestError from '../errors/bad-request-error';

const createOrder = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const {
      items,
      total,
      payment: _payment,
      email: _email,
      phone: _phone,
      address: _address,
    } = req.body;

    const products = await Product.find({ _id: { $in: items } });

    // Проверка products
    if (products.length !== items.length) {
      return next(new BadRequestError('Some products not found'));
    }

    // Проверка что товар продаётся
    if (products.some((product) => product.price === null)) {
      return next(new BadRequestError('Product not for sale'));
    }

    // Проверка что стоимость переданных товаров в сумме равна total
    const calculatedTotal = products.reduce((sum, product) => sum + (product.price || 0), 0);

    if (calculatedTotal !== total) {
      return next(new BadRequestError('Total price mismatch'));
    }

    // Генерация id заказа
    const orderId = faker.string.uuid();

    return res.json({
      id: orderId,
      total: calculatedTotal,
    });
  } catch (error) {
    return next(error);
  }
};

export default createOrder;
