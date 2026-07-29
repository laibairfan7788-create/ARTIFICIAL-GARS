
import React, { useState, useEffect, useCallback } from 'react'
import { Button, Spinner, Card } from 'react-bootstrap'
import { getProducts, deleteProduct } from '../../api/adminApi'
import { useNotification } from '../../context/NotificationContext'
import DataTable from 'react-data-table-component'

const Products = () => {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { notify } = useNotification()

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true)
      const res = await getProducts()
      const productData = res.data?.data || []
      setProducts(Array.isArray(productData) ? productData : [])
    } catch {
      notify('Failed to load products', 'error')
    } finally {
      setLoading(false)
    }
  }, [notify])

  useEffect(() => {
    fetchProducts()
  }, [fetchProducts])

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this product?')) return
    try {
      await deleteProduct(id)
      setProducts(prev => prev.filter(p => p.id !== id))
      notify('Product deleted', 'success')
    } catch {
      notify('Failed to delete product', 'error')
    }
  }

  const columns = [
    { name: 'ID', selector: row => row.id, sortable: true },
    { name: 'Name', selector: row => row.name, sortable: true },
    { name: 'Category', selector: row => row.category || 'Uncategorized' },
    { name: 'Price', selector: row => `$${row.price?.toFixed(2)}`, sortable: true },
    {
      name: 'Actions',
      cell: row => (
        <Button variant="danger" size="sm" onClick={() => handleDelete(row.id)}>
          <i className="fas fa-trash me-1"></i> Delete
        </Button>
      ),
    },
  ]

  return (
    <>
      <h4 className="fw-bold mb-4">Products</h4>
      <Card>
        <Card.Body>
          <DataTable
            columns={columns}
            data={products}
            progressPending={loading}
            pagination
            title=""
          />
        </Card.Body>
      </Card>
    </>
  )
}

export default Products