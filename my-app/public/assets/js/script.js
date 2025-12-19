// --- Global API Configuration ---
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;
// --- Core Data Initialization & Management ---

/**
 * Initializes default user data (ONLY USERS, NO INVENTORY/BORROWED ITEMS).
 */
function initData() {
    if (!localStorage.getItem('users')) {
        const defaultUsers = [
            { id: 'admin', email: 'admin@system.com', username: 'Administrator', password: 'adminpassword', role: 'admin' },
            { id: 'user1', email: 'user@example.com', username: 'RegularUser', password: 'userpassword', role: 'user' }
        ];
        localStorage.setItem('users', JSON.stringify(defaultUsers));
    }
}

/**
 * Gets data from localStorage (Used for currentUser and users, NOT inventory).
 */
function getStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null; 
}

/**
 * Sets data in localStorage (Used for currentUser, NOT inventory).
 */
function setStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

// ----------------------------------------------------------------------
// --- Inventory and Borrowing API Functions (NEW API LAYER) ---
// ----------------------------------------------------------------------

/**
 * Fetches the current inventory list from the Laravel backend.
 * GET /api/inventory
 */
async function fetchInventory() {
    try {
        const response = await fetch(`${API_BASE_URL}/inventory`); 
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const data = await response.json();
        // Return the array of items
        return data.data || data; 
    } catch (error) {
        console.error('❌ Error fetching inventory:', error);
        return []; 
    }
}

/**
 * Sends a request to the API to add a new inventory item.
 * POST /api/inventory
 */
async function addInventoryItem(itemData) {
    try {
        const response = await fetch(`${API_BASE_URL}/inventory`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(itemData),
        });

        if (!response.ok) {
            const errorBody = await response.json();
            throw new Error(errorBody.message || 'Failed to add item to server.');
        }
        return await response.json();
    } catch (error) {
        console.error('❌ Error adding inventory item:', error);
        throw error;
    }
}

/**
 * Sends a request to the API to process a borrowing transaction.
 * POST /api/borrow (Assumed Endpoint)
 */
async function processBorrowItem(transactionData) {
    try {
        // This endpoint will handle decreasing the inventory quantity and logging the transaction
        const response = await fetch(`${API_BASE_URL}/borrow`, { 
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(transactionData),
        });

        if (!response.ok) {
            const errorBody = await response.json();
            throw new Error(errorBody.message || 'Failed to process borrowing request.');
        }

        return await response.json();
    } catch (error) {
        console.error('❌ Error processing borrow request:', error);
        throw error;
    }
}

// ----------------------------------------------------------------------
// --- Authentication & Initialization (RETAINED/MODIFIED) ---
// ----------------------------------------------------------------------

function checkAuth(requiredRole) {
    // ... (Authentication logic remains the same for now, using localStorage session)
    const currentUser = getStorage('currentUser');
    if (!currentUser || !currentUser.email) {
        alert('You must be logged in to view this page.');
        window.location.href = 'login.html';
        return false;
    }

    if (requiredRole === 'admin' && currentUser.role !== 'admin') {
        alert('Access denied. Administrator privileges required.');
        window.location.href = 'dashboard.html'; 
        return false;
    }

    if (window.location.pathname.includes('admin') && currentUser.role !== 'admin') {
        window.location.href = 'dashboard.html';
        return false;
    }
    return currentUser;
}

function logout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'login.html';
}

function getCurrentDate() {
    return new Date().toISOString().split('T')[0];
}

function getDueDate() {
    const date = new Date();
    date.setDate(date.getDate() + 14); 
    return date.toISOString().split('T')[0];
}

document.addEventListener('DOMContentLoaded', () => {
    initData(); 
    const isLoginPage = window.location.pathname.endsWith('login.html');
    const isSignupPage = window.location.pathname.endsWith('signup.html');

    if (!isLoginPage && !isSignupPage) {
        let requiredRole = null;
        if (window.location.pathname.includes('admin')) {
             requiredRole = 'admin';
        } else if (window.location.pathname.endsWith('dashboard.html')) {
            const currentUser = getStorage('currentUser');
            if (currentUser && currentUser.role === 'admin') {
                window.location.href = 'adminhome.html';
                return;
            }
        }
        checkAuth(requiredRole);
    }
});

document.querySelectorAll('.logout-button').forEach(button => {
    button.addEventListener('click', logout);
});

function checkBackendConnection() {
    const backendUrl = 'http://localhost:8000'; 
    fetch(backendUrl)
        .then(response => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            return response.json(); 
        })
        .then(data => {
            console.log('✅ Backend Connected! Message:', data.message);
        })
        .catch(error => {
            console.error('❌ Backend Connection failed:', error);
        });
}

window.onload = checkBackendConnection;