# TODO - Fix Orders not showing in Admin

- [x] Add `createOrder` controller in `backend/controllers/userController.js` to save `Order` documents.

- [x] Add `POST /user/orders` route in `backend/routes/userRoutes.js` (protected by auth).

- [x] Update `frontend/src/pages/admin/Orders.jsx` to correctly read response shape (array vs `{data:[...]}`).

- [x] Run backend + frontend smoke test: create order as user; verify admin list shows order.



