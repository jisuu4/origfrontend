import React from 'react'

function Contact() {
    return (
        <div>
            <div className="navbar">
                <div className="nav-links">
                    <a href="Dashboard" className="home-icon-link" title="Home">
                        <svg className="home-icon" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg">
                            <path d="M260.44 2.138L15.938 256.634l31.114 31.114L85.112 291.95v169.912h341.776V291.95l38.06-4.188 31.114-31.114L260.44 2.138zM315.522 461.862h-111.08V350.782h111.08v111.08z"/>
                        </svg>
                    </a>
                    <a href="Profile">Profile</a>
                    <a href="About">About Us</a>
                    <a href="Contact" className="active">Contact</a>
                </div> 
            <button className="logout-button" onClick={() => window.location.href='Login'}> 
                    Logout 
                </button>
            </div> 

            <div className="content-wrapper"> 
                <div className="page-container">
                    <h1 className="page-header">Get in Touch</h1>
                    <p className="contact-info"> We're here to help! Reach out for support, feedback, or business inquiries.</p>
                    
                    <form className="contact-form" action="#" method="POST"> 
                        <input type="text" placeholder="Your Full Name" required />
                        <input type="email" placeholder="Your Email Address" required />
                        <input type="text" placeholder="Subject (e.g., 'Technical Support', 'Feature Request')" required />
                        <textarea placeholder="Your Message" rows="6" required></textarea>
                        <button type="submit" className="submit-button"> 
                            Send Message 
                        </button> 
                    </form>
                    
                <div style={{ textAlign: 'center', marginTop: '30px', paddingTop: '20px', borderTop: '1px dashed rgba(84, 172, 191, 0.3)' }}>
                    <p><strong>&#128231; Email:</strong> support@itemportal.com</p>
                    <p><strong>&#128222; Phone:</strong> +1 (555) 123-4567</p>
                    
                    </div> 
                </div> 
            </div> 
        </div>
    )
}

export default Contact