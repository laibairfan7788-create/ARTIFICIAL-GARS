
// import React, { useState, useEffect, useCallback } from 'react'
// import { Button, Spinner, Card } from 'react-bootstrap'
// import { getUsers, deleteUser } from '../../api/adminApi'
// import { useNotification } from '../../context/NotificationContext'
// import DataTable from 'react-data-table-component'

// const Users = () => {
//   const [users, setUsers] = useState([])
//   const [loading, setLoading] = useState(true)
//   const { notify } = useNotification()

//   const fetchUsers = useCallback(async () => {
//     try {
//       setLoading(true)
//       const res = await getUsers()
//       const userData = res.data?.data || []
//       setUsers(Array.isArray(userData) ? userData : [])
//     } catch {
//       notify('Failed to load users', 'error')
//     } finally {
//       setLoading(false)
//     }
//   }, [notify])

//   useEffect(() => {
//     fetchUsers()
//   }, [fetchUsers])

//   const handleDelete = async (id) => {
//     if (!window.confirm('Delete this user?')) return
//     try {
//       await deleteUser(id)
//       setUsers(prev => prev.filter(u => u.id !== id))
//       notify('User deleted', 'success')
//     } catch {
//       notify('Failed to delete user', 'error')
//     }
//   }

//   const columns = [
//     { name: 'Name', selector: row => row.name, sortable: true },
//     { name: 'Email', selector: row => row.email, sortable: true },
//     { name: 'Role', selector: row => row.role || 'user' },
//     {
//       name: 'Actions',
//       cell: row => (
//         <Button variant="danger" size="sm" onClick={() => handleDelete(row.id)}>
//           <i className="fas fa-trash me-1"></i> Delete
//         </Button>
//       ),
//     },
//   ]

//   return (
//     <>
//       <h4 className="fw-bold mb-4">Users</h4>
//       <Card>
//         <Card.Body>
//           <DataTable
//             columns={columns}
//             data={users}
//             progressPending={loading}
//             pagination
//             title=""
//           />
//         </Card.Body>
//       </Card>
//     </>
//   )
// }

// export default Users
import React, { useState, useEffect, useCallback } from 'react'
import { Button, Spinner, Card } from 'react-bootstrap'
import { getUsers, deleteUser } from '../../api/adminApi'
import { useNotification } from '../../context/NotificationContext'
import DataTable from 'react-data-table-component'

const Users = () => {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const { notify } = useNotification()

  const fetchUsers = useCallback(async () => {
    try {
      setLoading(true)
      const res = await getUsers()
      // ✅ Handle nested data structure
      const userData = res.data?.data || res.data || []
      setUsers(Array.isArray(userData) ? userData : [])
    } catch (error) {
      console.error('❌ Fetch users error:', error)
      notify('Failed to load users', 'error')
    } finally {
      setLoading(false)
    }
  }, [notify])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  const handleDelete = async (id) => {
    if (!id) {
      console.error('❌ Delete called with undefined ID')
      notify('Invalid user ID', 'error')
      return
    }
    
    if (!window.confirm('Delete this user?')) return
    
    try {
      await deleteUser(id)
      // ✅ Use _id for filtering
      setUsers(prev => prev.filter(u => u._id !== id))
      notify('User deleted successfully', 'success')
    } catch (error) {
      console.error('❌ Delete error:', error)
      notify(error.response?.data?.message || 'Failed to delete user', 'error')
    }
  }

  const columns = [
    { name: 'Name', selector: row => row.name, sortable: true },
    { name: 'Email', selector: row => row.email, sortable: true },
    { name: 'Role', selector: row => row.role || 'user', sortable: true },
    {
      name: 'Actions',
      cell: row => (
        <Button 
          variant="danger" 
          size="sm" 
          onClick={() => handleDelete(row._id)}  // ✅ Use _id
        >
          <i className="fas fa-trash me-1"></i> Delete
        </Button>
      ),
      width: '120px',
    },
  ]

  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4 className="fw-bold">Users</h4>
        <Button variant="primary" size="sm" disabled>
          <i className="fas fa-plus me-1"></i> Add User (coming soon)
        </Button>
      </div>
      <Card>
        <Card.Body>
          <DataTable
            columns={columns}
            data={users}
            progressPending={loading}
            pagination
            title=""
            noDataComponent={
              <div className="text-center py-4">
                <p className="text-muted">No users found</p>
              </div>
            }
          />
        </Card.Body>
      </Card>
    </>
  )
}

export default Users