import React from 'react'

function Signup() {
    return (
        <div>
            <div class="auth-container">
        <h2>Sign Up</h2>
        <div id="errorMessage" style={{ display:'none' }}></div>
        <div id="successMessage" style={{display:'none' }}></div>
        
        <form id="signupForm">
            <div class="input-group">
                <label for="username">Username</label>
                <input type="text" id="username" name="username" placeholder="Choose a username" required />
            </div>
            <div class="input-group">
                <label for="email">Email</label>
                <input type="email" id="email" name="email" placeholder="Enter your email" required />
            </div>
            <div class="input-group">
                <label for="password">Password</label>
                <input type="password" id="password" name="password" placeholder="Create a password" required />
            </div>
            <div class="input-group">
                <label for="confirm-password">Confirm Password</label>
                <input type="password" id="confirm-password" name="confirm_password" placeholder="Re-enter your password" required />
            </div>
            
            <button type="submit" class="auth-button">Sign Up</button>

            <div class="link-text">
                Already have an account? <a href="Login">Login</a>
            </div>
        </form>
    </div>
        </div>
    )
}

export default Signup