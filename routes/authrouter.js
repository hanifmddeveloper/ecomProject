const express = require('express');
const { registrationController,loginController,verifyEmailController, forgotPassword, resetPassword,resendVarificationEmail } = require('../controllers/authController');
const _ = express.Router();



/**
 * @swagger
 * /api/v1/auth/registration:
 *   post:
 *     summary: Register a new user
 *     description: Register a user account and send an email verification link.
 *     tags: 
 *       - Authentication
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - fullName
 *               - email
 *               - password
 *               - confirmPassword
 *               - terms
 *             properties:
 *               fullName:
 *                 type: string
 *                 example: Md Hanif
 *               email:
 *                 type: string
 *                 format: email
 *                 example: hanif@gmail.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: Hanif@123
 *               confirmPassword:
 *                 type: string
 *                 format: password
 *                 example: Hanif@123
 *               terms:
 *                 type: boolean
 *                 example: true
 *
 *     responses:
 *       201:
 *         description: Registration successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Registration Done
 *
 *       400:
 *         description: Validation error or email already exists
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: false
 *                 message:
 *                   type: string
 *                   example: Email already exists
 */
_.post('/registration', registrationController);

// _.post('/registration',registrationController)
_.post('/login',loginController)
_.post('/verify/:token',verifyEmailController)
_.post('/forgot-password',forgotPassword)
_.post('/reset-password/:token',resetPassword)
_.post('/resend/verify/:email',resendVarificationEmail)

module.exports = _