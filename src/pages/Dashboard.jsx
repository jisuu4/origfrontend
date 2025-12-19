import React from 'react'

function Dashboard() {
    return (
        <div>
            <div class="navbar">
        <div class="nav-links">
            <a href="#" class="home-icon-link" title="Home">
                <svg class="home-icon" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                    <path d="M260.44 2.138L15.938 256.634l31.114 31.114L85.112 291.95v169.912h341.776V291.95l38.06-4.188 31.114-31.114L260.44 2.138zM315.522 461.862h-111.08V350.782h111.08v111.08z"/>
                </svg>
            </a>
            <a href="Profile">Profile</a>
            <a href="About">About Us</a>
            <a href="Contact">Contact</a>
        </div>
          <button className="logout-button" onClick={() => window.location.href='Login'}> 
                    Logout 
                </button>
    </div>

    <div class="content-wrapper">
        <div class="dashboard-container">
            <h1 class="welcome-header">Welcome, <span>User!</span></h1>
            <p>Your portal for managing items is ready.</p>

            <div class="action-buttons">
                <button class="borrow-button" onclick="window.location.href='borrow'" >
                    Borrow Items
                </button>
            </div>
        </div>
    </div>
        </div>
    )
}

export default Dashboard