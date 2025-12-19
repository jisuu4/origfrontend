import React from 'react'

function About() {
    return (
        <div>
            <div class="navbar">
                <div class="nav-links">
                    <a href="Dashboard" class="home-icon-link" title="Home">
                        <svg class="home-icon" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                        <path d="M260.44 2.138L15.938 256.634l31.114 31.114L85.112 291.95v169.912h341.776V291.95l38.06-4.188 31.114-31.114L260.44 2.138zM315.522 461.862h-111.08V350.782h111.08v111.08z"/>
                        </svg>
                    </a>
                <a href="Profile">Profile</a>
                <a href="About" class="active">About Us</a>
                <a href="Contact">Contact</a>
            </div>
          <button className="logout-button" onClick={() => window.location.href='Login'}> 
                    Logout 
                </button>
    </div>

    <div class="content-wrapper">
        <div class="page-container">
            <h2 class="page-header">About Our Inventory Management</h2>
            <h3 class="section-header">Our Mission</h3>
            <p class="about-text">
                To simplify and secure the process of asset management and sharing within your organization. We aim to replace outdated spreadsheets and manual tracking with a "modern, intuitive digital system" that saves time, reduces errors, and improves accountability for every item.
            </p>
            <h3 class="section-header">The Technology</h3>
            <p class="about-text">
                Built on a "secure cloud infrastructure", our portal ensures your data is safe and accessible from any device. We use "responsive design" (as you can see!), allowing you to manage inventory, approve loan requests, and check return dates whether you're on a desktop, tablet, or mobile phone.
            </p>
            
        <h3 class="section-header">What We Offer</h3>
            <ul class="about-text" style={{listStyleType: 'none', paddingLeft: '20px'}}>
                <li><b>&#10003; Centralized Item List </b></li>
                <li><b>&#10003; Quick Borrowing </b></li>
                <li><b>&#10003; Full Tracking </b></li>
            </ul>
        </div>
    </div>
        </div>
    )
}

export default About