import React from 'react'

function Show() {
    return (
        <div>
            <div class="navbar">
        <div class="nav-links">
            <a href="Adminhome" class="home-icon-link" title="Home">
                <svg class="home-icon" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M260.44 2.138L15.938 256.634l31.114 31.114L85.112 291.95v169.912h341.776V291.95l38.06-4.188 31.114-31.114L260.44 2.138zM315.522 461.862h-111.08V350.782h111.08v111.08z"/></svg>
            </a>
            <a href="Add">Add Item</a>
            <a href="Show" class="active">View Inventory</a>
        </div>
         <button className="logout-button" onClick={() => window.location.href='Login'}> 
                    Logout 
                </button>
    </div>

    <div class="content-wrapper">
        <div class="page-container">
            <h2 class="page-header">Current Inventory Stock</h2>

            <table class="data-table">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Item Name</th>
                        <th>Category</th>
                        <th>Quantity</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody id="inventoryTableBody">
                    </tbody>
            </table>
        </div>
    </div>

    <div id="updateModal" class="modal">
        <div class="modal-content">
            <h3>Update Item: <span id="modalItemName"></span></h3>
            <form id="updateItemForm">
                <input type="hidden" id="modalItemId"></input>
                <div class="input-group" style={{ textAlign: 'left'}}>
                    <label for="modalItemQuantity">New Quantity</label>
                    <input type="number" id="modalItemQuantity" min="0" required style={{width: '100%', padding: '10px', borderRadius: '5px'}}></input>
                </div>
                <div class="modal-buttons">
                    <button type="submit" class="yes-button">Save Changes</button>
                    <button type="button" class="no-button" onclick="document.getElementById('updateModal').style.display='none'">Cancel</button>
                </div>
            </form>
        </div>
    </div>
        </div>
    )
}

export default Show