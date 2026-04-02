import Joi from "joi";

export const createNoteSchema = Joi.object({
  text: Joi.string().min(4).max(900).required(),
});