import React from 'react'

function Add() {
    return (
        <div>
            <div class="navbar">
                <div class="nav-links">
                    <a href="Adminhome" class="home-icon-link" title="Home">
                        <svg class="home-icon" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M260.44 2.138L15.938 256.634l31.114 31.114L85.112 291.95v169.912h341.776V291.95l38.06-4.188 31.114-31.114L260.44 2.138zM315.522 461.862h-111.08V350.782h111.08v111.08z"/></svg>
                        </a>
                    <a href="Add" class="active">Add Item</a>
                    <a href="Show">View Inventory</a>
                </div>
              <button className="logout-button" onClick={() => window.location.href='Login'}> 
                    Logout 
                </button>
        </div>

    <div class="content-wrapper">
        <div class="page-container add-form-container">
            <h1 class="page-header">Add New Item to Inventory</h1>
            <div id="successMessage" style={{display: 'none', marginBottom: '20px' }}></div>

            <form id="addItemForm" class="add-item-form">
                <div class="input-group">
                    <label for="item-name">Item Name</label>
                    <input type="text" id="item-name" name="item-name" placeholder="e.g., Laptop (MacBook Pro), HDMI Cable" required />
                </div>

            <div class="input-group">
                <label for="category">Category</label>
                <select id="category" name="category" required>
                    <option value="">-- Select Category --</option>
                    <option value="Equipment">Equipment</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Tools">Tools</option>
                    <option value="Virtual Reality">Virtual Reality</option>
                    <option value="Other">Other</option>
                    </select>
                </div>

            <div class="input-group">
                <label for="quantity">Initial Quantity / Stock</label>
                <input type="number" id="quantity" name="quantity" placeholder="e.g., 10" min="1" required />
                  </div>

                <button type="submit">Add Item to Inventory</button>
            </form>
        </div>
    </div>
        </div>
    )
}

export default Add