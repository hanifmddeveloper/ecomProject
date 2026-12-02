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

/**
 * @swagger
 * /api/v1/auth/login:
 *   post:
 *     summary: User Login
 *     description: Login with email and password to receive an access token.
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
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: hanif@gmail.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: Hanif@123
 *
 *     responses:
 *       200:
 *         description: Login successful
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
 *                   example: Login Successful
 *                 data:
 *                   type: object
 *                   properties:
 *                     _id:
 *                       type: string
 *                       example: 65f123456789abcdef123456
 *                     fullName:
 *                       type: string
 *                       example: Md Hanif
 *                     email:
 *                       type: string
 *                       example: hanif@gmail.com
 *                     role:
 *                       type: string
 *                       example: user
 *                 accessToken:
 *                   type: string
 *                   example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *
 *       400:
 *         description: Invalid input or credentials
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
 *                   example: Invalid Credential
 */
_.post('/login', loginController);

// _.post('/login',loginController)


/**
 * @swagger
 * /api/v1/auth/verify/{token}:
 *   post:
 *     summary: Verify User Email
 *     description: Verify user email using the verification token sent to the user's email address.
 *     tags:
 *       - Authentication
 *
 *     parameters:
 *       - in: path
 *         name: token
 *         required: true
 *         description: Email verification JWT token
 *         schema:
 *           type: string
 *         example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *
 *     responses:
 *       200:
 *         description: Email verified successfully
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
 *                   example: Email Verified
 *
 *       400:
 *         description: Invalid or expired verification token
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
 *                   example: Invalid or expired verification token
 */
_.post('/verify/:token', verifyEmailController);

// _.post('/verify/:token',verifyEmailController)


/**
 * @swagger
 * /api/v1/auth/forgot-password:
 *   post:
 *     summary: Forgot Password
 *     description: Generate a password reset token and send a password reset link to the user's email.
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
 *               - email
 *             properties:
 *               email:
 *                 type: string
 *                 format: email
 *                 example: hanif@gmail.com
 *
 *     responses:
 *       200:
 *         description: Password reset email sent successfully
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
 *                   example: Please check your email to reset your password
 *
 *       400:
 *         description: Invalid email or user not found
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
 *                   example: User Not Found
 */
_.post('/forgot-password', forgotPassword);

// _.post('/forgot-password',forgotPassword)


/**
 * @swagger
 * /api/v1/auth/reset-password/{token}:
 *   post:
 *     summary: Reset User Password
 *     description: Reset user password using the password reset token received via email.
 *     tags:
 *       - Authentication
 *
 *     parameters:
 *       - in: path
 *         name: token
 *         required: true
 *         description: Password reset JWT token received via email
 *         schema:
 *           type: string
 *         example: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
 *
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - newPassword
 *               - confirmPassword
 *             properties:
 *               newPassword:
 *                 type: string
 *                 format: password
 *                 example: NewPassword@123
 *               confirmPassword:
 *                 type: string
 *                 format: password
 *                 example: NewPassword@123
 *
 *     responses:
 *       200:
 *         description: Password updated successfully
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
 *                   example: Password update done
 *
 *       400:
 *         description: Validation error or invalid reset token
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
 *                   example: Invalid or expired reset token
 *
 *       404:
 *         description: User not found
 */
_.post('/reset-password/:token', resetPassword);

// _.post('/reset-password/:token',resetPassword)


/**
 * @swagger
 * /api/v1/auth/resend/verify/{email}:
 *   post:
 *     summary: Resend Email Verification
 *     description: Generate a new email verification token and resend the verification email to the user.
 *     tags:
 *       - Authentication
 *
 *     parameters:
 *       - in: path
 *         name: email
 *         required: true
 *         description: User's registered email address
 *         schema:
 *           type: string
 *           format: email
 *         example: hanif@gmail.com
 *
 *     responses:
 *       200:
 *         description: Verification email sent successfully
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
 *                   example: Check your email
 *
 *       400:
 *         description: Invalid email or email not found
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
 *                   example: Email not found
 */
_.post('/resend/verify/:email', resendVarificationEmail);

// _.post('/resend/verify/:email',resendVarificationEmail)

module.exports = _