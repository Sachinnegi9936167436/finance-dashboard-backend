const Joi = require('joi');

const createRecord = Joi.object({
  amount: Joi.number().required(),
  type: Joi.string().valid('income', 'expense').required(),
  category: Joi.string().required(),
  date: Joi.date(),
  notes: Joi.string().allow('', null)
});

const updateRecord = Joi.object({
  amount: Joi.number(),
  type: Joi.string().valid('income', 'expense'),
  category: Joi.string(),
  date: Joi.date(),
  notes: Joi.string().allow('', null)
}).min(1);

module.exports = {
  createRecord,
  updateRecord
};
