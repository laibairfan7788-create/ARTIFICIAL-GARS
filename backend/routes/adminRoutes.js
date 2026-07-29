
// const express = require('express');
// const router = express.Router();

// const { auth, admin } = require('../middleware/auth');
// const adminController = require('../controllers/adminController');


// // adminController exports do not match these names exactly (e.g. adminController has
// // getAllUsers, not getUsers). Map route handlers to the actual exported functions.
// const {
//   getDashboardStats,
//   // Users
//   getAllUsers: getUsers,
//   updateUser,
//   deleteUser
// } = adminController;




// // ================= Dashboard =================
// router.get('/stats', auth, admin, getDashboardStats);


// // ================= Users =================
// router.get('/users', auth, admin, getUsers);
// router.put('/users/:id', auth, admin, updateUser);
// router.delete('/users/:id', auth, admin, deleteUser);


// // ================= Products =================
// // Use dedicated productRoutes controller but mounted under /api/admin for UI compatibility.
// // Product routes are already implemented in backend/routes/productRoutes.js, but that file is mounted at /api/product.
// // This file re-exposes the same handlers under /api/admin.
// const { getProducts, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
// const upload = require('../middleware/upload');
// router.get('/products', auth, admin, getProducts);
// router.post('/products', auth, admin, upload.single('image'), createProduct);
// router.put('/products/:id', auth, admin, updateProduct);
// router.delete('/products/:id', auth, admin, deleteProduct);


// // ================= Orders =================
// const { getOrders } = require('../controllers/userController');
// // admin status update is not currently implemented as a controller export; block for now to avoid 500s.
// router.get('/orders', auth, admin, getOrders);


// // ================= Gallery =================
// // Gallery admin routes exist in backend/routes/galleryRoutes.js but mounted under /api/gallery.
// // Re-expose them here.
// const {
//   getGallery: getAdminGallery,
//   uploadImage,
//   updateImage,
//   deleteImage,
// } = require('../controllers/galleryController');
// router.get('/gallery', auth, admin, getAdminGallery);
// router.post('/gallery', auth, admin, upload.single('image'), uploadImage);
// router.put('/gallery/:id', auth, admin, updateImage);
// router.delete('/gallery/:id', auth, admin, deleteImage);

// module.exports = router;
const express = require('express');
const router = express.Router();
const { auth, admin } = require('../middleware/auth');
const adminController = require('../controllers/adminController');

// Destructure all controller functions
const {
  getDashboardStats,
  getAllUsers: getUsers,
  getUserById,
  updateUser,
  deleteUser,
  getAllContacts,
  getContactById,
  updateContactStatus,
  deleteContact,
  getAllFAQs,
  getFAQById,
  createFAQ,
  updateFAQ,
  deleteFAQ,
  getAllDistributors,
  getDistributorById,
  createDistributor,
  updateDistributor,
  deleteDistributor,
  getAllOrders,
  updateOrderStatus,
  getSettings,
  updateSettings,
} = adminController;

// ================= Dashboard =================
router.get('/stats', auth, admin, getDashboardStats);

// ================= Users =================
router.get('/users', auth, admin, getUsers);
router.get('/users/:id', auth, admin, getUserById);
router.put('/users/:id', auth, admin, updateUser);
router.delete('/users/:id', auth, admin, deleteUser);

// ================= Products =================
const { getProducts, createProduct, updateProduct, deleteProduct } = require('../controllers/productController');
const upload = require('../middleware/upload');
router.get('/products', auth, admin, getProducts);
router.post('/products', auth, admin, upload.single('image'), createProduct);
router.put('/products/:id', auth, admin, updateProduct);
router.delete('/products/:id', auth, admin, deleteProduct);

// ================= Orders =================
router.get('/orders', auth, admin, getAllOrders);
router.put('/orders/:id', auth, admin, updateOrderStatus);

// ================= Gallery =================
const {
  getGallery: getAdminGallery,
  uploadImage,
  updateImage,
  deleteImage,
} = require('../controllers/galleryController');
router.get('/gallery', auth, admin, getAdminGallery);
router.post('/gallery', auth, admin, upload.single('image'), uploadImage);
router.put('/gallery/:id', auth, admin, updateImage);
router.delete('/gallery/:id', auth, admin, deleteImage);

// ================= Contacts =================
router.get('/contacts', auth, admin, getAllContacts);
router.get('/contacts/:id', auth, admin, getContactById);
router.put('/contacts/:id', auth, admin, updateContactStatus);
router.delete('/contacts/:id', auth, admin, deleteContact);

// ================= FAQs =================
router.get('/faqs', auth, admin, getAllFAQs);
router.get('/faqs/:id', auth, admin, getFAQById);
router.post('/faqs', auth, admin, createFAQ);
router.put('/faqs/:id', auth, admin, updateFAQ);
router.delete('/faqs/:id', auth, admin, deleteFAQ);

// ================= Distributors =================
router.get('/distributors', auth, admin, getAllDistributors);
router.get('/distributors/:id', auth, admin, getDistributorById);
router.post('/distributors', auth, admin, createDistributor);
router.put('/distributors/:id', auth, admin, updateDistributor);
router.delete('/distributors/:id', auth, admin, deleteDistributor);

// ================= Settings =================
router.get('/settings', auth, admin, getSettings);
router.put('/settings', auth, admin, updateSettings);

module.exports = router;