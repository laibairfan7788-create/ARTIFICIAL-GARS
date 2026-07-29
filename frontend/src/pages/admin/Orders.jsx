
// import React, { useState, useEffect, useCallback } from 'react'
// import { Card, Table, Spinner, Badge, Form, Button, Row, Col } from 'react-bootstrap'
// import { getOrders } from '../../api/adminApi'
// import { useNotification } from '../../context/NotificationContext'
// import styled from 'styled-components'

// const StatusBadge = styled(Badge)`
//   padding: 0.3rem 0.8rem;
//   font-weight: 600;
//   font-size: 0.75rem;
//   border-radius: 20px;
//   text-transform: capitalize;
// `

// const getStatusVariant = (status) => {
//   const map = {
//     pending: 'warning',
//     processing: 'info',
//     shipped: 'primary',
//     completed: 'success',
//     cancelled: 'danger',
//     refunded: 'secondary',
//   }
//   return map[status?.toLowerCase()] || 'secondary'
// }

// const formatCurrency = (amount) => {
//   if (!amount) return '$0.00'
//   return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
// }

// const Orders = () => {
//   const [orders, setOrders] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [searchTerm, setSearchTerm] = useState('')
//   const { notify } = useNotification()

//   const fetchOrders = useCallback(async () => {
//     try {
//       setLoading(true)
//       const res = await getOrders()
//       const payload = Array.isArray(res.data) ? res.data : res.data?.data
//       setOrders(Array.isArray(payload) ? payload : [])

//     } catch {
//       notify('Failed to load orders', 'error')
//     } finally {
//       setLoading(false)
//     }
//   }, [notify])

//   useEffect(() => {
//     fetchOrders()
//   }, [fetchOrders])

//   const filteredOrders = orders.filter(o =>
//     o.id?.toString().includes(searchTerm) ||
//     o.customerName?.toLowerCase().includes(searchTerm.toLowerCase())
//   )

//   if (loading) {
//     return (
//       <div className="text-center py-5">
//         <Spinner animation="border" variant="success" />
//         <p className="mt-2 text-muted">Loading orders...</p>
//       </div>
//     )
//   }

//   return (
//     <>
//       <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
//         <h4>Orders</h4>
//         <div className="d-flex gap-2">
//           <Form.Control
//             type="text"
//             placeholder="Search orders..."
//             size="sm"
//             value={searchTerm}
//             onChange={(e) => setSearchTerm(e.target.value)}
//             style={{ width: '200px' }}
//           />
//           <Button variant="outline-secondary" size="sm" onClick={fetchOrders}>
//             <i className="fas fa-sync"></i>
//           </Button>
//         </div>
//       </div>

//       <Card>
//         <Card.Body className="p-0">
//           <Table striped hover responsive>
//             <thead>
//               <tr>
//                 <th>Order ID</th>
//                 <th>Customer</th>
//                 <th>Total</th>
//                 <th>Status</th>
//                 <th>Date</th>
//                 <th>Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredOrders.length === 0 ? (
//                 <tr>
//                   <td colSpan="6" className="text-center text-muted py-4">
//                     {searchTerm ? 'No orders match your search' : 'No orders found'}
//                   </td>
//                 </tr>
//               ) : (
//                 filteredOrders.map((o) => (
//                   <tr key={o.id}>
//                     <td>#{o.id}</td>
//                     <td>{o.customerName || 'N/A'}</td>
//                     <td>{formatCurrency(o.total)}</td>
//                     <td>
//                       <StatusBadge bg={getStatusVariant(o.status)}>
//                         {o.status || 'Pending'}
//                       </StatusBadge>
//                     </td>
//                     <td>{new Date(o.createdAt).toLocaleDateString()}</td>
//                     <td>
//                       <Button variant="outline-primary" size="sm">
//                         View
//                       </Button>
//                     </td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </Table>
//         </Card.Body>
//       </Card>
//     </>
//   )
// }

// export default Orders
import React, { useState, useEffect, useCallback } from 'react'
import { Card, Table, Spinner, Badge, Form, Button, Row, Col } from 'react-bootstrap'
import { getOrders, updateOrderStatus } from '../../api/adminApi'
import { useNotification } from '../../context/NotificationContext'
import styled from 'styled-components'

const StatusBadge = styled(Badge)`
  padding: 0.3rem 0.8rem;
  font-weight: 600;
  font-size: 0.75rem;
  border-radius: 20px;
  text-transform: capitalize;
  cursor: pointer;
`

const getStatusVariant = (status) => {
  const map = {
    pending: 'warning',
    processing: 'info',
    shipped: 'primary',
    completed: 'success',
    cancelled: 'danger',
    refunded: 'secondary',
  }
  return map[status?.toLowerCase()] || 'secondary'
}

const formatCurrency = (amount) => {
  if (!amount) return '$0.00'
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

const Orders = () => {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const { notify } = useNotification()

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true)
      console.log('📦 Fetching orders...')
      const res = await getOrders()
      console.log('📦 Orders response:', res)
      
      const data = res.data?.data || res.data || []
      setOrders(Array.isArray(data) ? data : [])
      console.log(`📦 ${data.length} orders loaded`)
    } catch (error) {
      console.error('❌ Fetch orders error:', error)
      notify('Failed to load orders', 'error')
      setOrders([])
    } finally {
      setLoading(false)
    }
  }, [notify])

  useEffect(() => {
    fetchOrders()
  }, [fetchOrders])

  const filteredOrders = orders.filter(o => {
    const q = searchTerm.toLowerCase()
    return (
      o._id?.toLowerCase().includes(q) ||
      o.userId?.name?.toLowerCase().includes(q) ||
      o.userId?.email?.toLowerCase().includes(q) ||
      o.status?.toLowerCase().includes(q) ||
      o.total?.toString().includes(q)
    )
  })

  const handleStatusUpdate = async (id, newStatus) => {
    try {
      await updateOrderStatus(id, newStatus)
      notify('Order status updated successfully', 'success')
      fetchOrders()
    } catch (error) {
      notify('Failed to update order status', 'error')
    }
  }

  const statusOptions = ['pending', 'processing', 'shipped', 'completed', 'cancelled', 'refunded']

  const totalOrders = orders.length
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0)
  const pendingOrders = orders.filter(o => o.status?.toLowerCase() === 'pending').length
  const completedOrders = orders.filter(o => o.status?.toLowerCase() === 'completed').length

  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="success" />
        <p className="mt-2 text-muted">Loading orders...</p>
      </div>
    )
  }

  return (
    <>
      <div className="d-flex justify-content-between align-items-center flex-wrap mb-4">
        <h4>Orders</h4>
        <div className="d-flex gap-2">
          <Form.Control
            type="text"
            placeholder="Search orders..."
            size="sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ width: '200px' }}
          />
          <Button variant="outline-secondary" size="sm" onClick={fetchOrders}>
            <i className="fas fa-sync"></i>
          </Button>
        </div>
      </div>

      <Row className="g-3 mb-4">
        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between">
                <div>
                  <div className="text-muted small text-uppercase">Total Orders</div>
                  <div className="h4 fw-bold">{totalOrders}</div>
                </div>
                <i className="fas fa-shopping-cart text-success fa-2x opacity-50"></i>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between">
                <div>
                  <div className="text-muted small text-uppercase">Revenue</div>
                  <div className="h4 fw-bold">{formatCurrency(totalRevenue)}</div>
                </div>
                <i className="fas fa-dollar-sign text-warning fa-2x opacity-50"></i>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between">
                <div>
                  <div className="text-muted small text-uppercase">Pending</div>
                  <div className="h4 fw-bold">{pendingOrders}</div>
                </div>
                <i className="fas fa-clock text-info fa-2x opacity-50"></i>
              </div>
            </Card.Body>
          </Card>
        </Col>
        <Col md={3} sm={6}>
          <Card className="border-0 shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between">
                <div>
                  <div className="text-muted small text-uppercase">Completed</div>
                  <div className="h4 fw-bold">{completedOrders}</div>
                </div>
                <i className="fas fa-check-circle text-success fa-2x opacity-50"></i>
              </div>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card>
        <Card.Body className="p-0">
          <Table striped hover responsive>
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Email</th>
                <th>Total</th>
                <th>Status</th>
                <th>Date</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center text-muted py-4">
                    {searchTerm ? 'No orders match your search' : 'No orders found'}
                  </td>
                </tr>
              ) : (
                filteredOrders.map((o) => (
                  <tr key={o._id}>
                    <td>
                      <span className="fw-bold">#{o._id?.slice(-6) || 'N/A'}</span>
                    </td>
                    <td>{o.userId?.name || 'N/A'}</td>
                    <td>{o.userId?.email || 'N/A'}</td>
                    <td>{formatCurrency(o.total)}</td>
                    <td>
                      <Form.Select
                        size="sm"
                        value={o.status || 'pending'}
                        onChange={(e) => handleStatusUpdate(o._id, e.target.value)}
                        style={{ minWidth: '120px' }}
                      >
                        {statusOptions.map((status) => (
                          <option key={status} value={status}>
                            {status.charAt(0).toUpperCase() + status.slice(1)}
                          </option>
                        ))}
                      </Form.Select>
                    </td>
                    <td>{new Date(o.createdAt).toLocaleDateString()}</td>
                    <td>
                      <Button 
                        variant="outline-primary" 
                        size="sm"
                        onClick={() => notify(`Order #${o._id?.slice(-6)} details`, 'info')}
                      >
                        <i className="fas fa-eye"></i>
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </Table>
        </Card.Body>
      </Card>
    </>
  )
}

export default Orders