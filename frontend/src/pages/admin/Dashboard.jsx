
import React, { useState, useEffect, useCallback } from 'react'
import { Row, Col, Card, Spinner, Button, Modal, Form, Image } from 'react-bootstrap'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useNotification } from '../../context/NotificationContext'
import { getGallery, uploadGalleryImage, deleteGalleryImage } from '../../api/galleryApi'
import styled from 'styled-components'
import DataTable from 'react-data-table-component'

const StatCard = styled(Card)`
  border: none;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.06);
  transition: transform 0.2s, box-shadow 0.2s;
  cursor: pointer;
  
  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 40px rgba(46,139,71,0.15);
  }
  
  .stat-icon {
    font-size: 2.2rem;
    color: ${props => props.$iconColor || 'var(--green-mid)'};
    opacity: 0.6;
  }
  
  .stat-number {
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--dark);
  }
  
  .stat-label {
    font-size: 0.85rem;
    color: var(--muted);
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }
`

const AdminDashboard = () => {
  const { user } = useAuth()
  const { notify } = useNotification()
  const navigate = useNavigate()
  
  // ─── State ──────────────────────────────────────────────────────
  const [stats, setStats] = useState({
    totalUsers: "",
    totalOrders: "",
    // totalRevenue: "",
    pendingOrders: "",
  })
  const [loading, setLoading] = useState(true)
  const [images, setImages] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({ title: '', description: '', category: '' })
  const [selectedFile, setSelectedFile] = useState(null)
  const [preview, setPreview] = useState(null)
  const [submitting, setSubmitting] = useState(false)
  const [galleryLoading, setGalleryLoading] = useState(false)

  // ─── Fetch Dashboard Stats ─────────────────────────────────────
  const fetchStats = useCallback(async () => {
    try {
      // 🔄 Replace with your actual API call
      // const res = await getDashboardStats()
      // setStats(res.data)
      
      // For now, keep zeros – will be replaced by real data from backend
      setStats({
        totalUsers: "",
        totalOrders: "",
        // totalRevenue: "",
        pendingOrders: "",
      })
    } catch (error) {
      console.error('❌ Stats fetch error:', error)
    }
  }, [])

  // ─── Fetch Gallery Images ──────────────────────────────────────
  const fetchImages = useCallback(async () => {
    try {
      setGalleryLoading(true)
      const res = await getGallery()
      const imageData = res.data?.data || []
      setImages(Array.isArray(imageData) ? imageData : [])
    } catch (error) {
      console.error('❌ Fetch error:', error)
      setImages([])
    } finally {
      setGalleryLoading(false)
    }
  }, [])

  // ─── Load Data ──────────────────────────────────────────────────
  useEffect(() => {
    const loadData = async () => {
      setLoading(true)
      await Promise.all([fetchStats(), fetchImages()])
      setLoading(false)
    }
    loadData()
  }, [fetchStats, fetchImages])

  // ─── Handlers ──────────────────────────────────────────────────
  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      setSelectedFile(file)
      setPreview(URL.createObjectURL(file))
    }
  }

  const resetForm = () => {
    setFormData({ title: '', description: '', category: '' })
    setSelectedFile(null)
    setPreview(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formDataToSend = new FormData()
    formDataToSend.append('title', formData.title)
    formDataToSend.append('description', formData.description || '')
    formDataToSend.append('category', formData.category || '')
    if (selectedFile) formDataToSend.append('image', selectedFile)

    try {
      setSubmitting(true)
      await uploadGalleryImage(formDataToSend)
      notify('Image uploaded successfully', 'success')
      setShowModal(false)
      resetForm()
      fetchImages()
    } catch (err) {
      notify(err.response?.data?.message || 'Upload failed', 'error')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this image?')) return
    try {
      await deleteGalleryImage(id)
      notify('Image deleted successfully', 'success')
      fetchImages()
    // eslint-disable-next-line no-unused-vars
    } catch (error) {
      notify('Failed to delete image', 'error')
    }
  }

  const handleCardClick = (path) => {
    navigate(path)
  }

  // ─── Table Columns ─────────────────────────────────────────────
  const columns = [
    {
      name: 'Image',
      cell: row => (
        <Image
          src={row.url}
          thumbnail
          style={{ width: '60px', height: '60px', objectFit: 'cover' }}
          onError={(e) => {
            e.target.src = 'https://placehold.co/400x300/eee/999?text=No+Image'
          }}
        />
      ),
      width: '100px',
    },
    { name: 'Title', selector: row => row.title, sortable: true },
    { name: 'Category', selector: row => row.category || 'Uncategorized', sortable: true },
    {
      name: 'Actions',
      cell: row => (
        <div className="d-flex gap-2">
          <Button 
            variant="danger" 
            size="sm" 
            onClick={() => handleDelete(row._id)}
          >
            <i className="fas fa-trash"></i>
          </Button>
        </div>
      ),
      width: '100px',
    },
  ]

  // ─── Stat Cards (No hardcoded values) ──────────────────────────
  const statItems = [
    { 
      label: 'Total Users', 
      value: stats.totalUsers, 
      icon: 'fa-users', 
      color: 'var(--green-mid)',
      path: '/admin/users'
    },
    { 
      label: 'Total Orders', 
      value: stats.totalOrders, 
      icon: 'fa-shopping-cart', 
      color: '#f5a623',
      path: '/admin/orders'
    },
    // { 
    //   label: 'Revenue', 
    //   value: `$${stats.totalRevenue.toLocaleString()}`, 
    //   icon: 'fa-dollar-sign', 
    //   color: '#28a745',
    //   path: '/admin/orders'
    // },
    { 
      label: 'Gallery Images', 
      // value: images.length, 
      icon: 'fa-images', 
      color: '#17a2b8',
      path: '/admin/gallery'
    },
  ]

  // ─── Loading ────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="text-center py-5">
        <Spinner animation="border" variant="success" />
        <p className="mt-2 text-muted">Loading dashboard...</p>
      </div>
    )
  }

  // ─── Render ──────────────────────────────────────────────────────
  return (
    <>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h4 className="fw-bold mb-1">Welcome back, {user?.name}!</h4>
          <p className="text-muted">Here's what's happening with your store today.</p>
        </div>
        <Button variant="primary" onClick={() => setShowModal(true)}>
          <i className="fas fa-plus me-2"></i> Add Image
        </Button>
      </div>

      {/* ─── Clickable Stats Cards ─── */}
      <Row className="g-4 mb-4">
        {statItems.map((item, idx) => (
          <Col key={idx} md={3} sm={6}>
            <StatCard 
              $iconColor={item.color}
              onClick={() => handleCardClick(item.path)}
            >
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center">
                  <div>
                    <div className="stat-number">
                      {typeof item.value === 'number' ? item.value : item.value}
                    </div>
                    <div className="stat-label">{item.label}</div>
                  </div>
                  <i className={`fas ${item.icon} stat-icon`}></i>
                </div>
              </Card.Body>
            </StatCard>
          </Col>
        ))}
      </Row>

      {/* ─── Gallery Table ─── */}
      <Row className="g-4">
        <Col md={12}>
          <Card>
            <Card.Header className="fw-bold d-flex justify-content-between align-items-center">
              <span><i className="fas fa-images me-2"></i> Gallery Images</span>
              <Button variant="primary" size="sm" onClick={() => setShowModal(true)}>
                <i className="fas fa-plus me-1"></i> Add Image
              </Button>
            </Card.Header>
            <Card.Body>
              <DataTable
                columns={columns}
                data={images}
                progressPending={galleryLoading}
                pagination
                paginationPerPage={5}
                noDataComponent={
                  <div className="text-center py-4">
                    <i className="fas fa-images fa-2x text-muted mb-2" style={{ opacity: 0.3 }}></i>
                    <p className="text-muted">No images uploaded yet. Click "Add Image" to upload.</p>
                  </div>
                }
              />
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* ─── Add Modal ─── */}
      <Modal show={showModal} onHide={() => setShowModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Add New Image</Modal.Title>
        </Modal.Header>
        <Form onSubmit={handleSubmit}>
          <Modal.Body>
            <Form.Group className="mb-3">
              <Form.Label>Title *</Form.Label>
              <Form.Control
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                rows="2"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Category</Form.Label>
              <Form.Control
                type="text"
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                placeholder="e.g., Garden, Sports, Office"
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Image *</Form.Label>
              <Form.Control type="file" accept="image/*" onChange={handleFileSelect} required />
            </Form.Group>
            {preview && (
              <div className="mt-2">
                <Image src={preview} thumbnail style={{ maxHeight: '200px' }} />
              </div>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
            <Button type="submit" variant="primary" disabled={submitting}>
              {submitting ? 'Uploading...' : 'Upload'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </>
  )
}

export default AdminDashboard