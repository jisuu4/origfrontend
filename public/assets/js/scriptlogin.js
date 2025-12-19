 document.getElementById('loginForm').addEventListener('submit', async function(event) {
        event.preventDefault();

        const emailInput = document.getElementById('email').value;
        const passwordInput = document.getElementById('password').value;
        const errorMessage = document.getElementById('errorMessage');
        const API_LOGIN_URL = `${API_BASE_URL}/login`; 

        try {
            const response = await fetch(API_LOGIN_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: emailInput, password: passwordInput })
            });

            const data = await response.json();

            // Check if status is 200/201 (Success)
            if (response.ok) {
                // CRITICAL SAFETY CHECK: Ensure the server returned the user object
                const user = data.user; 
                if (!user || !user.role) {
                    throw new Error("Login successful, but server did not return complete user data (missing role).");
                }
                
                // Save the user session data (This replaces the old localStorage logic)
                setStorage('currentUser', { 
                    id: user.id, 
                    email: user.email, 
                    username: user.username, 
                    role: user.role 
                });
                
                errorMessage.style.display = 'none';

                // Redirect based on the role returned by the API
                window.location.href = (user.role === 'admin') ? 'adminhome.html' : 'dashboard.html';

            } 
            // Handle Failed Login (e.g., Status 401 Unauthorized)
            else if (response.status === 401) {
                errorMessage.textContent = data.message || 'Invalid email or password.';
                errorMessage.style.display = 'block';
            } 
            // Handle other API errors (500, etc.)
            else {
                errorMessage.textContent = data.message || 'A server error occurred. Please try again.';
                errorMessage.style.display = 'block';
                console.error('API Error:', data);
            }

        } catch (error) {
            // Handle Network/CORS/Client-side JSON errors
            console.error('Network/Client Error during login:', error);
            errorMessage.textContent = 'Could not connect to the server. Check if the server is running.';
            errorMessage.style.display = 'block';
        }
    });