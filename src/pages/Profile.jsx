import React from 'react'

function Profile() {
    return (
        <div>
            <div class="navbar">
                <div class="nav-links">
                    <a href="Dashboard" class="home-icon-link" title="Home">
                    <svg class="home-icon" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg"><path d="M260.44 2.138L15.938 256.634l31.114 31.114L85.112 291.95v169.912h341.776V291.95l38.06-4.188 31.114-31.114L260.44 2.138zM315.522 461.862h-111.08V350.782h111.08v111.08z"/></svg>
                </a>
                <a href="Profile" class="active">Profile</a>
                <a href="Borrow">Borrow Item</a>
                <a href="About">About Us</a>
                <a href="Contact">Contact</a>
            </div>
              <button className="logout-button" onClick={() => window.location.href='Login'}> 
                    Logout 
                </button>
        </div>

    <div class="content-wrapper">
        <div class="page-container">
            <h2 class="page-header" id="welcomeMessage">Welcome, <span id="profileUsername">User</span></h2>

            <h3 class="section-header">Account Information</h3>
            <div class="profile-info-grid">
                <strong>Username:</strong> <span id="infoUsername"></span>
                <strong>Email:</strong> <span id="infoEmail"></span>
                <strong>Role:</strong> <span id="infoRole"></span>
                <strong>Member Since:</strong> <span>January 15, 2023</span>
            </div>

            <h3 class="section-header">Borrowed Items</h3>
            <ul class="borrowed-items-list" id="borrowedItemsList">
                <li id="noBorrowedItems" style={{textAlign: 'center', padding: '20px', color: 'var(--light-blue)'}}>
                    You currently have no active borrowed items.
                </li>
            </ul>
        </div>
    </div>
</div>
    )
}

export default Profile