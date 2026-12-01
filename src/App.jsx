
import { useState } from 'react'
import './App.css'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')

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
                <p>0</p>
                <span>Items currently stored</span>
              </div>

              <div className="card">
                <div className="card-icon">🏷️</div>
                <h3>Categories</h3>
                <p>0</p>
                <span>Available categories</span>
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

      <button className="add-button">
        + Add Item
      </button>
    </div>

    <div className="inventory-toolbar">
      <input
        type="text"
        placeholder="Search items..."
        className="search-input"
      />

      <select className="category-filter">
        <option value="all">All Categories</option>
      </select>
    </div>

    <div className="inventory-panel">
      <div className="inventory-panel-heading">
        <h2>All Items</h2>
        <span>0 items</span>
      </div>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Item</th>
              <th>Category</th>
              <th>Quantity</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td colSpan="5" className="empty-inventory">
                <div>
                  <span>📦</span>
                  <h3>No items yet</h3>
                  <p>Your inventory items will appear here.</p>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

  </section>
)}


      </main>
    </div>
  )
}

export default App
