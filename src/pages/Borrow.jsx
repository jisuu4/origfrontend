import React from 'react'

function Borrow() {
    return (
        <div>
             <div class="navbar">
        <div class="nav-links">
            <a href="Dashboard" class="home-icon-link" title="Home">
                <svg class="home-icon" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M260.44 2.138L15.938 256.634l31.114 31.114L85.112 291.95v169.912h341.776V291.95l38.06-4.188 31.114-31.114L260.44 2.138zM315.522 461.862h-111.08V350.782h111.08v111.08z"/></svg>
            </a>
            <a href="Profile">Profile</a>
            <a href="Borrow" class="active">Borrow Item</a>
            <a href="About">About Us</a>
            <a href="Contact">Contact</a>
        </div>
     <button className="logout-button" onClick={() => window.location.href='Login'}> 
                    Logout 
                </button>
      
    </div>

    <div class="content-wrapper">
        <div class="page-container">
            <h2 class="page-header">Available Items for Borrowing</h2>
            
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Item Name</th>
                        <th>Category</th>
                        <th>Available Stock</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody id="inventoryTableBody">
                    <tr><td colspan="4" style={{textAlign: 'center'}}>Loading inventory...</td></tr>
                </tbody>
            </table>
        </div>
    </div>
        </div>
    )
}

export default Borrow