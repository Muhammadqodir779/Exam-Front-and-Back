import Joi from 'joi';

export const employeeSchema = Joi.object({
  name: Joi.string().min(3).required(),
  role: Joi.string().required(),
  salary: Joi.number().required(),
  contact: Joi.string().required()
});
