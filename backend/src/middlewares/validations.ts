import { celebrate, Joi, Segments } from 'celebrate';

const objectId = Joi.string().hex().length(24);

export const validateObjId = celebrate({
  [Segments.PARAMS]: Joi.object().keys({
    productId: objectId.required(),
  }),
});

export const validateProductBody = celebrate({
  [Segments.BODY]: Joi.object()
    .keys({
      title: Joi.string().min(2).max(30).required(),
      image: Joi.object()
        .keys({
          fileName: Joi.string().required(),
          originalName: Joi.string().required(),
        })
        .required(),
      category: Joi.string().required(),
      description: Joi.string().optional(),
      price: Joi.number().allow(null).optional(),
    })
    .required(),
});

export const validateProductUpdateBody = celebrate({
  [Segments.BODY]: Joi.object()
    .keys({
      title: Joi.string().min(2).max(30),
      image: Joi.object().keys({
        fileName: Joi.string().required(),
        originalName: Joi.string().required(),
      }),
      category: Joi.string(),
      description: Joi.string().optional(),
      price: Joi.number().allow(null),
    })
    .min(1)
    .required(),
});

export const validateOrderBody = celebrate({
  [Segments.BODY]: Joi.object()
    .keys({
      items: Joi.array().items(objectId.required()).min(1).required(),
      total: Joi.number().min(0).required(),
      payment: Joi.string().valid('card', 'online').required(),
      email: Joi.string().email().required(),
      phone: Joi.string().min(3).required(),
      address: Joi.string().min(1).required(),
    })
    .required(),
});
