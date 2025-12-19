import React from 'react'

function Login() {
    return (
        <div>
                <div class="auth-container">
                    <h2>Login</h2>
                    <div id="errorMessage" class="error-message">Invalid email or password.</div>
                    
                    <form id="loginForm">
                        <div class="input-group">
                            <label for="email">Email</label>
                            <input type="email" id="email" name="email" placeholder="Enter your email" required/>
                            </div>
                <div class="input-group">
                    <label for="password">Password</label>
                    <input type="password" id="password" name="password" placeholder="Enter your password" required/>
                </div>
            <button type="submit" class="auth-button">Login</button>
            <div class="link-text">
                Don't have an account? <a href="Signup">Sign Up</a>
            </div>

        </form>
         <script src="assets/js/script.js"></script>
    </div>
        </div>
    )
}

export default Login