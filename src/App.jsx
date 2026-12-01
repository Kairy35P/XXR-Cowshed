
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  
const [items, setItems] = useState(() => {
  try {
    const savedItems = localStorage.getItem('xxr-cowshed-items')
    return savedItems ? JSON.parse(savedItems) : []
  } catch (error) {
    console.error('Failed to load inventory:', error)
    return []
  }
})

const [showAddForm, setShowAddForm] = useState(false)
const [editingItemId, setEditingItemId] = useState(null)
const [itemName, setItemName] = useState('')
const [itemCategory, setItemCategory] = useState('')
const [itemQuantity, setItemQuantity] = useState('')
const [itemDescription, setItemDescription] = useState('')
const [searchTerm, setSearchTerm] = useState('')
const [categoryFilter, setCategoryFilter] = useState('All')
useEffect(() => {
  localStorage.setItem(
    'xxr-cowshed-items',
    JSON.stringify(items)
  )
}, [items])

const totalItems = items.length

const totalCategories = new Set(
  items.map((item) => item.category)
).size

const filteredItems = items.filter((item) => {
  const matchesSearch = item.name
    .toLowerCase()
    .includes(searchTerm.toLowerCase())

  const matchesCategory =
    categoryFilter === 'All' || item.category === categoryFilter

  return matchesSearch && matchesCategory
})

const sortedItems = [...filteredItems].sort((a, b) => {
  const aStartsWithNumber = /^\d/.test(a.name)
  const bStartsWithNumber = /^\d/.test(b.name)

  if (aStartsWithNumber && !bStartsWithNumber) return -1
  if (!aStartsWithNumber && bStartsWithNumber) return 1

  return a.name.localeCompare(b.name, undefined, {
    numeric: true,
    sensitivity: 'base'
  })
})

  
const handleAddItem = () => {
  if (
    !itemName.trim() ||
    !itemCategory ||
    itemQuantity === '' ||
    Number(itemQuantity) < 0
  ) {
    alert('Please complete all fields correctly.')
    return
  }

  if (editingItemId !== null) {
    // Update existing item
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === editingItemId
          ? {
              ...item,
              name: itemName,
              category: itemCategory,
              quantity: Number(itemQuantity),
              description: itemDescription
            }
          : item
      )
    )
  } else {
    // Add new item
    const newItem = {
      id: Date.now(),
      name: itemName,
      category: itemCategory,
      quantity: Number(itemQuantity),
      description: itemDescription
    }

    setItems((prevItems) => [...prevItems, newItem])
  }

  // Reset form
  setItemName('')
  setItemCategory('')
  setItemQuantity('')
  setItemDescription('')
  setEditingItemId(null)
  setShowAddForm(false)
}

const handleDeleteItem = (id) => {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this item?'
  )

  if (confirmDelete) {
    setItems(items.filter((item) => item.id !== id))
  }
}

const handleCategoryClick = (category) => {
  setCategoryFilter(category)
  setSearchTerm('')
  setActivePage('Inventory')
}

const handleEditItem = (item) => {
  setEditingItemId(item.id)

  setItemName(item.name)
  setItemCategory(item.category)
  setItemQuantity(String(item.quantity))
  setItemDescription(item.description || '')

  setShowAddForm(true)
}
const handleCancelForm = () => {
  setShowAddForm(false)
  setEditingItemId(null)

  setItemName('')
  setItemCategory('')
  setItemQuantity('')
  setItemDescription('')
}

  const menuItems = [
    'Dashboard',
    'Inventory',
    'Categories',
    'Reports',
    'Backup & Restore'
  ]

  return (
    <div className="app">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <h2>XXR Cowshed</h2>
          <p>Storage Management</p>
        </div>

        <nav className="navigation">
          {menuItems.map((item) => (
            <button
              key={item}
              className={`nav-link ${activePage === item ? 'active' : ''}`}
              onClick={() => setActivePage(item)}
            >
              {item}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <p>XXR Cowshed v1.0</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main">

        {activePage === 'Dashboard' && (
          <>
            <section className="welcome">
              <div>
                <p className="welcome-label">OVERVIEW</p>
                <h1>Welcome to XXR Cowshed 👋</h1>
                <p className="welcome-text">
                  Here's what's happening in your storage today.
                </p>
              </div>
            </section>

            <section className="dashboard">
              <div className="card">
  <div className="card-icon">📦</div>
  <h3>Total Items</h3>
  <p>{totalItems}</p>
  <span>Items currently stored</span>
</div>

              <div className="card category-card">
  <div className="card-icon">🏷️</div>
  <h3>Categories</h3>
  <p>{totalCategories}</p>

  <div className="dashboard-category-list">
    {['Equipment', 'Tools', 'Others'].map((category) => (
      <button
        key={category}
        onClick={() => handleCategoryClick(category)}
      >
        {category}
        <span>
          {items.filter((item) => item.category === category).length}
        </span>
      </button>
    ))}
  </div>
</div>

              <div className="card">
                <div className="card-icon">⚠️</div>
                <h3>Low Stock</h3>
                <p>0</p>
                <span>Items running low</span>
              </div>
            </section>

            <section className="dashboard-bottom">
              <div className="panel inventory-overview">
                <h2>Inventory Overview</h2>
                <p className="panel-description">
                  Distribution of items by category.
                </p>

                <div className="empty-chart">
                  <span>📊</span>
                  <p>Your inventory chart will appear here.</p>
                </div>
              </div>

              <div className="panel recent-activity">
                <h2>Recent Activity</h2>
                <p className="panel-description">
                  Latest changes in your storage.
                </p>

                <div className="activity-list">
                  <div className="activity-item">
                    <span className="activity-icon">➕</span>
                    <div>
                      <h4>Items Added</h4>
                      <p>Recently added items will appear here.</p>
                    </div>
                  </div>

                  <div className="activity-item">
                    <span className="activity-icon">✏️</span>
                    <div>
                      <h4>Items Updated</h4>
                      <p>Recently updated items will appear here.</p>
                    </div>
                  </div>

                  <div className="activity-item">
                    <span className="activity-icon">🗑️</span>
                    <div>
                      <h4>Items Deleted</h4>
                      <p>Recently deleted items will appear here.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        
{activePage === 'Inventory' && (
  <section className="inventory-page">

    <div className="page-heading">
      <div>
        <p className="welcome-label">MANAGEMENT</p>
        <h1>Inventory</h1>
        <p className="welcome-text">
          Manage and organise your storage items.
        </p>
      </div>

      <button
  className="add-button"
  onClick={() => setShowAddForm(true)}
>
  + Add Item
</button>
    </div>
    {showAddForm && (
  <div className="inventory-panel">
    <div className="inventory-panel-heading">
      <h2>{editingItemId !== null ? 'Edit Item' : 'Add New Item'}</h2>

      <button onClick={handleCancelForm}>
  ✕
</button>
    </div>

    <div className="add-item-form">

  <div className="form-group">
    <label>Item Name</label>
    <input
  type="text"
  placeholder="Enter item name..."
  value={itemName}
  onChange={(e) => setItemName(e.target.value)}
/>
  </div>

  <div className="form-group">
    <label>Category</label>
    <select
  value={itemCategory}
  onChange={(e) => setItemCategory(e.target.value)}
>
  <option value="">Select category</option>
  <option value="Equipment">Equipment</option>
  <option value="Tools">Tools</option>
  <option value="Others">Others</option>
</select>
  </div>

  <div className="form-group">
    <label>Quantity</label>
    <input
  type="number"
  min="0"
  placeholder="Enter quantity..."
  value={itemQuantity}
  onChange={(e) => setItemQuantity(e.target.value)}
/>
  </div>

  <div className="form-group">
    <label>Description</label>
    <textarea
  placeholder="Enter item description..."
  rows="3"
  value={itemDescription}
  onChange={(e) => setItemDescription(e.target.value)}
/>
  </div>

  <div className="form-actions">
    <button
  className="cancel-button"
  onClick={handleCancelForm}
>
  Cancel
</button>

    <button
  className="save-button"
  onClick={handleAddItem}
>
  {editingItemId !== null ? 'Update Item' : 'Save Item'}
</button>
  </div>

</div>

  </div>
)}
      
<div className="inventory-toolbar">

  <input
    type="text"
    placeholder="Search items..."
    className="search-input"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
  />

  <select
    className="category-filter"
    value={categoryFilter}
    onChange={(e) => setCategoryFilter(e.target.value)}
  >
    <option value="All">All Categories</option>
    <option value="Equipment">Equipment</option>
    <option value="Tools">Tools</option>
    <option value="Others">Others</option>
  </select>

</div>

    <div className="inventory-panel">
      <div className="inventory-panel-heading">
        <h2>All Items</h2>
        <span>{items.length} items</span>
      </div>

      <div className="table-container">
        <table>
          <thead>
  <tr>
    <th>No.</th>
    <th>Item</th>
    <th>Category</th>
    <th>Quantity</th>
    <th>Description</th>
    <th>Actions</th>
  </tr>
</thead>

          
<tbody>
  {items.length === 0 ? (
    // Situation 1: No inventory items exist
    <tr>
      <td colSpan="5" className="empty-inventory">
        <div>
          <span>📦</span>
          <h3>No items yet</h3>
          <p>Your inventory items will appear here.</p>
        </div>
      </td>
    </tr>
  ) : filteredItems.length === 0 ? (
    // Situation 2: Search has no matching results
    <tr>
      <td colSpan="5" className="empty-inventory">
        <div>
          <span>🔍</span>
          <h3>No matching items</h3>
          <p>Try searching with another name.</p>
        </div>
      </td>
    </tr>
  ) : (
    // Situation 3: Display matching inventory items
    sortedItems.map((item, index) => (
  <tr key={item.id}>
    <td>{index + 1}</td>
    <td>{item.name}</td>
        <td>{item.category}</td>
        <td>{item.quantity}</td>
        <td>{item.description || '-'}</td>
        <td>
  <button
    className="edit-button"
    onClick={() => handleEditItem(item)}
  >
    Edit
  </button>

  <button
    className="delete-button"
    onClick={() => handleDeleteItem(item.id)}
  >
    Delete
  </button>
</td>
      </tr>
    ))
  )}
</tbody>

        </table>
      </div>
    </div>

  </section>
)}


{activePage === 'Categories' && (
  <section className="categories-page">

    <div className="page-heading">
      <div>
        <p className="welcome-label">ORGANISATION</p>
        <h1>Categories</h1>
        <p className="welcome-text">
          Browse your inventory by category.
        </p>
      </div>
    </div>

    <div className="categories-grid">
      {['Equipment', 'Tools', 'Others'].map((category) => {
        const categoryItems = items.filter(
          (item) => item.category === category
        )

        return (
          <div className="inventory-panel" key={category}>

            <div className="inventory-panel-heading">
              <h2>{category}</h2>
              <span>{categoryItems.length} items</span>
            </div>

            {categoryItems.length === 0 ? (
              <p className="category-empty">
                No items in this category yet.
              </p>
            ) : (
              <div className="category-item-list">
                {categoryItems.map((item) => (
                  <div className="category-item" key={item.id}>
                    <div>
                      <h3>{item.name}</h3>
                      <p>{item.description || 'No description'}</p>
                    </div>

                    <span>Qty: {item.quantity}</span>
                  </div>
                ))}
              </div>
            )}

            <button
              className="category-view-button"
              onClick={() => handleCategoryClick(category)}
            >
              View in Inventory →
            </button>

          </div>
        )
      })}
    </div>

  </section>
)}


      </main>
    </div>
  )
}

export default App
