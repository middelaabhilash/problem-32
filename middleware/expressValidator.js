// Please don't change the pre-written code
// Import the necessary modules here
import { body, validationResult } from 'express-validator';

export const formValidation = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Enter a valid email'),
  body('image')
    .custom((_, { req }) => Boolean(req.file))
    .withMessage('Profile image is required'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }
    next();
  },
];
