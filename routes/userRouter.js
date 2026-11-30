const express = require('express')
const _ = express.Router()
const {getAllUser} = require('../controllers/userController')
const {getAllProduct,getSingleProduct,ratingController}= require('../controllers/productController')
const { getAllCategory, getAllSubCategory, getAllCategoryWiseSubCategory, getAllOwnerWiseCategory } = require('../controllers/vendorController')
const { createCart,increDecre,getCart } = require('../controllers/cartController')
const { paymentController, paymentVerify,reOrder } = require('../controllers/paymentController')

// _.get('/allusers',getAllUser)
/**
 * @swagger
 * /api/users:
 *   get:
 *     summary: Get all users
 *     description: Retrieve a list of all registered users from the database.
 *     tags:
 *       - Users
 *     responses:
 *       200:
 *         description: Users retrieved successfully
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
 *                   example: Users fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 671a2b3c4d5e6f7890123456
 *                       name:
 *                         type: string
 *                         example: John Doe
 *                       email:
 *                         type: string
 *                         example: john@gmail.com
 *                       role:
 *                         type: string
 *                         example: user
 *       500:
 *         description: Internal server error
 */
_.get('/allusers',getAllUser);
/**
 * @swagger
 * /api/product/all/product:
 *   get:
 *     summary: Get all products
 *     description: Retrieve a list of all products with their details.
 *     tags: [Product]
 *     responses:
 *       200:
 *         description: Products retrieved successfully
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
 *                   example: "All products retrieved successfully"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: "671a2b3c4d5e6f7890123456"
 *                       title:
 *                         type: string
 *                         example: "Gaming Desktop PC"
 *                       description:
 *                         type: string
 *                         example: "High-performance desktop for gaming and development"
 *                       shortDescription:
 *                         type: string
 *                         example: "Powerful gaming desktop"
 *                       sku:
 *                         type: string
 *                         example: "GPC-001"
 *                       slug:
 *                         type: string
 *                         example: "gaming-desktop-pc"
 *                       price:
 *                         type: number
 *                         example: 85000
 *                       discountPrice:
 *                         type: number
 *                         example: 79999
 *                       stock:
 *                         type: integer
 *                         example: 10
 *                       status:
 *                         type: string
 *                         enum: [approve, rejected, pending]
 *                         example: pending
 *                       images:
 *                         type: array
 *                         items:
 *                           type: object
 *                           properties:
 *                             url:
 *                               type: string
 *                               example: "https://example.com/images/product.jpg"
 *                             isMain:
 *                               type: boolean
 *                               example: true
 *                       category:
 *                         type: string
 *                         example: "671a2b3c4d5e6f7890123456"
 *                       subCategory:
 *                         type: string
 *                         example: "671a2b3c4d5e6f7890123457"
 *       401:
 *         description: Unauthorized
 *       403:
 *         description: Forbidden
 *       500:
 *         description: Internal server error
 */
_.get('/all/product',getAllProduct)
// singal product by slug
_.get('/single/product/:slug',getSingleProduct)
/**
 * @swagger
 * /api/vendor/all/category:
 *   get:
 *     summary: Get all categories
 *     description: Retrieve all available categories from the database.
 *     tags:
 *       - Vendor
 *     responses:
 *       200:
 *         description: All categories fetched successfully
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
 *                   example: All categories fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 671a2b3c4d5e6f7890123456
 *                       name:
 *                         type: string
 *                         example: Electronics
 *                       slug:
 *                         type: string
 *                         example: electronics
 *                       description:
 *                         type: string
 *                         example: All electronic products
 *                       isActive:
 *                         type: boolean
 *                         example: true
 *       401:
 *         description: Unauthorized access
 *       403:
 *         description: Vendor access required
 *       500:
 *         description: Internal server error
 */
_.get('/all/category', getAllCategory)
/**
 * @swagger
 * /api/vendor/all/subcategory:
 *   get:
 *     summary: Get all subcategories
 *     description: Retrieve all available subcategories from the database.
 *     tags:
 *       - Vendor
 *     responses:
 *       200:
 *         description: All subcategories fetched successfully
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
 *                   example: All subcategories fetched successfully
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: 671a2b3c4d5e6f7890123456
 *                       name:
 *                         type: string
 *                         example: Smartphones
 *                       slug:
 *                         type: string
 *                         example: smartphones
 *                       description:
 *                         type: string
 *                         example: All types of smartphones
 *                       category:
 *                         type: string
 *                         example: 671a2b3c4d5e6f7890123457
 *                       isActive:
 *                         type: boolean
 *                         example: true
 *       401:
 *         description: Unauthorized access
 *       403:
 *         description: Vendor access required
 *       500:
 *         description: Internal server error
 */
_.get('/all/subcategory', getAllSubCategory)
/**
 * @swagger
 * /api/vendor/all/category/{id}/subcategory:
 *   get:
 *     summary: Get all subcategories by category ID
 *     description: Retrieve all subcategories associated with a specific category.
 *     tags: [Vendor]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Category MongoDB ObjectId
 *         schema:
 *           type: string
 *           example: "671a2b3c4d5e6f7890123456"
 *     responses:
 *       200:
 *         description: Subcategories retrieved successfully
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
 *                   example: "Subcategories retrieved successfully"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: "671a2b3c4d5e6f7890123456"
 *                       name:
 *                         type: string
 *                         example: "Smartphones"
 *                       slug:
 *                         type: string
 *                         example: "smartphones"
 *                       description:
 *                         type: string
 *                         example: "Smartphones and mobile devices"
 *                       category:
 *                         type: string
 *                         example: "671a2b3c4d5e6f7890123456"
 *                       isActive:
 *                         type: boolean
 *                         example: true
 *       400:
 *         description: Invalid category ID
 *       404:
 *         description: Category or subcategories not found
 *       500:
 *         description: Internal server error
 */
_.get('/all/category/:id/subcategory', getAllCategoryWiseSubCategory)
/**
 * @swagger
 * /api/vendor/all/user/{id}/category:
 *   get:
 *     summary: Get all categories by vendor ID
 *     description: Retrieve all categories created by a specific vendor/user.
 *     tags: [Vendor]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: Vendor/User MongoDB ObjectId
 *         schema:
 *           type: string
 *           example: "671a2b3c4d5e6f7890123456"
 *     responses:
 *       200:
 *         description: Categories retrieved successfully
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
 *                   example: "Categories retrieved successfully"
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: "671a2b3c4d5e6f7890123456"
 *                       name:
 *                         type: string
 *                         example: "Electronics"
 *                       slug:
 *                         type: string
 *                         example: "electronics"
 *                       description:
 *                         type: string
 *                         example: "Electronic products category"
 *                       isActive:
 *                         type: boolean
 *                         example: true
 *       400:
 *         description: Invalid user ID
 *       404:
 *         description: User or categories not found
 *       500:
 *         description: Internal server error
 */
_.get('/all/user/:id/category', getAllOwnerWiseCategory)
// create add to card
/**
 * @swagger
 * /api/cart/create/cart:
 *   post:
 *     summary: Create a new cart
 *     tags: [Cart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - productId
 *               - owner
 *               - quantity
 *             properties:
 *               productId:
 *                 type: string
 *                 example: 674a12345678901234567890
 *               owner:
 *                 type: string
 *                 example: 674a12345678901234567891
 *               quantity:
 *                 type: number
 *                 example: 2
 *     responses:
 *       201:
 *         description: Cart created successfully
 *       400:
 *         description: Invalid request data
 *       404:
 *         description: Product or user not found
 *       500:
 *         description: Internal server error
 */
_.post('/create/cart', createCart);

// add to cart
/**
 * @swagger
 * /api/cart/cart/incredecre:
 *   post:
 *     summary: Increase or decrease cart product quantity
 *     tags: [Cart]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - cartId
 *               - quantity
 *             properties:
 *               cartId:
 *                 type: string
 *                 example: 674a12345678901234567890
 *               quantity:
 *                 type: number
 *                 example: 2
 *     responses:
 *       200:
 *         description: Cart quantity updated successfully
 *       400:
 *         description: Invalid request data
 *       404:
 *         description: Cart not found
 *       500:
 *         description: Internal server error
 */
_.post('/cart/incredecre', increDecre);
/**
 * @swagger
 * /api/cart/get/cart:
 *   get:
 *     summary: Get all cart products
 *     tags: [Cart]
 *     parameters:
 *       - in: query
 *         name: owner
 *         required: true
 *         schema:
 *           type: string
 *         example: 674a12345678901234567890
 *         description: User ID to get cart products
 *     responses:
 *       200:
 *         description: Cart products fetched successfully
 *       404:
 *         description: Cart not found
 *       500:
 *         description: Internal server error
 */
_.get('/get/cart', getCart);


// payment
/**
 * @swagger
 * /api/payment/payment:
 *   post:
 *     summary: Create a payment and place an order
 *     tags: [Payment]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - desc
 *               - cus_name
 *               - cus_email
 *               - cus_add1
 *               - cus_city
 *               - cus_state
 *               - cus_postcode
 *               - cus_phone
 *               - owner
 *             properties:
 *               desc:
 *                 type: string
 *                 example: Ecommerce product purchase
 *               cus_name:
 *                 type: string
 *                 example: Hanif
 *               cus_email:
 *                 type: string
 *                 example: hanif@gmail.com
 *               cus_add1:
 *                 type: string
 *                 example: Dhaka
 *               cus_add2:
 *                 type: string
 *                 example: Mirpur
 *               cus_city:
 *                 type: string
 *                 example: Dhaka
 *               cus_state:
 *                 type: string
 *                 example: Dhaka
 *               cus_postcode:
 *                 type: string
 *                 example: "1216"
 *               cus_phone:
 *                 type: string
 *                 example: "01712345678"
 *               owner:
 *                 type: string
 *                 example: 674a12345678901234567890
 *               coupon:
 *                 type: string
 *                 example: SAVE20
 *     responses:
 *       200:
 *         description: Payment initiated successfully
 *       400:
 *         description: Invalid payment information
 *       404:
 *         description: Cart or coupon not found
 *       500:
 *         description: Payment processing failed
 */
_.post('/payment', paymentController);

// reorder
/**
 * @swagger
 * /api/order/reorder:
 *   post:
 *     summary: Reorder previously purchased products
 *     tags: [Order]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - orderId
 *             properties:
 *               orderId:
 *                 type: string
 *                 description: Existing order ID
 *                 example: 674a12345678901234567890
 *     responses:
 *       200:
 *         description: Products added to cart successfully
 *       400:
 *         description: Insufficient product stock or invalid request
 *       404:
 *         description: Order or product not found
 *       500:
 *         description: Internal server error
 */
_.post('/reorder', reOrder);

// payment verify 
/**
 * @swagger
 * /api/payment/payment/verify/{id}:
 *   get:
 *     summary: Verify payment status
 *     tags: [Payment]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Payment transaction ID
 *         example: 674a12345678901234567890
 *     responses:
 *       200:
 *         description: Payment verified successfully
 *       400:
 *         description: Payment verification failed
 *       404:
 *         description: Payment or transaction not found
 *       500:
 *         description: Internal server error
 */
_.get('/payment/verify/:id', paymentVerify);


// Rating

_.post('/rating',ratingController)



module.exports = _