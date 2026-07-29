// import api from './axiosConfig'

// export const getUsers = () => api.get('/admin/users')
// export const updateUser = (id, data) => api.put(`/admin/users/${id}`, data)
// export const deleteUser = (id) => api.delete(`/admin/users/${id}`)

// export const getProducts = () => api.get('/admin/products')
// export const createProduct = (data) => api.post('/admin/products', data)
// export const updateProduct = (id, data) => api.put(`/admin/products/${id}`, data)
// export const deleteProduct = (id) => api.delete(`/admin/products/${id}`)

// export const getOrders = () => api.get('/admin/orders')
// export const updateOrderStatus = (id, status) => api.put(`/admin/orders/${id}`, { status })

// export const getGallery = () => api.get('/admin/gallery')
// export const uploadGalleryImage = (formData) => api.post('/admin/gallery', formData)
// export const deleteGalleryImage = (id) => api.delete(`/admin/gallery/${id}`)
import api from './axiosConfig'

// ─── Users ────────────────────────────────────────────────────────
export const getUsers = () => api.get('/admin/users')
export const getUser = (id) => api.get(`/admin/users/${id}`)
export const updateUser = (id, data) => api.put(`/admin/users/${id}`, data)
export const deleteUser = (id) => api.delete(`/admin/users/${id}`)

// ─── Products ────────────────────────────────────────────────────
export const getProducts = () => api.get('/admin/products')
export const createProduct = (data) => api.post('/admin/products', data)
export const updateProduct = (id, data) => api.put(`/admin/products/${id}`, data)
export const deleteProduct = (id) => api.delete(`/admin/products/${id}`)

// ─── Orders ──────────────────────────────────────────────────────
export const getOrders = () => api.get('/admin/orders')
export const updateOrderStatus = (id, status) => api.put(`/admin/orders/${id}`, { status })

// ─── Gallery ─────────────────────────────────────────────────────
export const getGallery = () => api.get('/admin/gallery')
export const uploadGalleryImage = (formData) => api.post('/admin/gallery', formData)
export const deleteGalleryImage = (id) => api.delete(`/admin/gallery/${id}`)

// ─── Contacts ────────────────────────────────────────────────────
export const getContacts = () => api.get('/admin/contacts')
export const getContact = (id) => api.get(`/admin/contacts/${id}`)
export const updateContactStatus = (id, status) => api.put(`/admin/contacts/${id}`, { status })
export const deleteContact = (id) => api.delete(`/admin/contacts/${id}`)

// ─── FAQs ────────────────────────────────────────────────────────
export const getFAQs = () => api.get('/admin/faqs')
export const getFAQ = (id) => api.get(`/admin/faqs/${id}`)
export const createFAQ = (data) => api.post('/admin/faqs', data)
export const updateFAQ = (id, data) => api.put(`/admin/faqs/${id}`, data)
export const deleteFAQ = (id) => api.delete(`/admin/faqs/${id}`)

// ─── Distributors ───────────────────────────────────────────────
export const getDistributors = () => api.get('/admin/distributors')
export const getDistributor = (id) => api.get(`/admin/distributors/${id}`)
export const createDistributor = (data) => api.post('/admin/distributors', data)
export const updateDistributor = (id, data) => api.put(`/admin/distributors/${id}`, data)
export const deleteDistributor = (id) => api.delete(`/admin/distributors/${id}`)

// ─── Settings ────────────────────────────────────────────────────
export const getSettings = () => api.get('/admin/settings')
export const updateSettings = (data) => api.put('/admin/settings', data)

// ─── Dashboard Stats ────────────────────────────────────────────
export const getDashboardStats = () => api.get('/admin/stats')