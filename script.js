/**
 * REST API Client Application
 * 
 * A professional demonstration of REST API integration using vanilla JavaScript.
 * Fetches user data from JSONPlaceholder API and dynamically renders it to the DOM.
 * 
 * Key Features:
 * - Asynchronous data fetching with Fetch API
 * - Loading and error state management
 * - XSS protection with HTML escaping
 * - Accessible UI with ARIA attributes
 * - Responsive design with staggered animations
 * 
 * @author Shruti Yadav
 */

// API Configuration
const API_CONFIG = {
    baseURL: 'https://jsonplaceholder.typicode.com',
    endpoints: {
        users: '/users'
    }
};

// DOM Element References
const elements = {
    fetchBtn: document.getElementById('fetchBtn'),
    clearBtn: document.getElementById('clearBtn'),
    statusMessage: document.getElementById('statusMessage'),
    dataContainer: document.getElementById('dataContainer')
};

// Application State
const state = {
    isLoading: false,
    users: [],
    hasError: false
};

/**
 * Initialize the application
 */
function init() {
    // Attach event listeners
    elements.fetchBtn.addEventListener('click', handleFetchUsers);
    elements.clearBtn.addEventListener('click', handleClearData);
    
    // Show initial empty state
    displayEmptyState();
}

/**
 * Handle fetch users button click
 */
async function handleFetchUsers() {
    // Prevent multiple simultaneous requests
    if (state.isLoading) return;
    
    // Update UI to loading state
    setLoadingState(true);
    showStatusMessage('Fetching user data from API...', 'loading');
    
    try {
        // Fetch data from API
        const users = await fetchUsers();
        
        // Update application state
        state.users = users;
        state.hasError = false;
        
        // Display success message
        showStatusMessage(`Successfully loaded ${users.length} users`, 'success');
        
        // Render users to DOM
        displayUsers(users);
        
    } catch (error) {
        // Handle error state
        state.hasError = true;
        console.error('Error fetching users:', error);
        
        // Show error message to user
        showStatusMessage('Failed to fetch data. Please try again.', 'error');
        displayErrorState(error.message);
        
    } finally {
        // Reset loading state
        setLoadingState(false);
    }
}

/**
 * Fetch users from the API
 * @returns {Promise<Array>} Array of user objects
 */
async function fetchUsers() {
    const url = `${API_CONFIG.baseURL}${API_CONFIG.endpoints.users}`;
    
    const response = await fetch(url, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json'
        }
    });
    
    // Check if response is successful
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
    }
    
    // Parse and return JSON data
    const data = await response.json();
    return data;
}

/**
 * Display users in the data container
 * @param {Array} users - Array of user objects
 */
function displayUsers(users) {
    // Clear existing content
    elements.dataContainer.innerHTML = '';
    
    // Generate user cards with staggered animation
    users.forEach((user, index) => {
        const userCard = createUserCard(user, index);
        elements.dataContainer.appendChild(userCard);
    });
}

/**
 * Create a user card element
 * @param {Object} user - User data object
 * @param {number} index - Card index for animation delay
 * @returns {HTMLElement} User card element
 */
function createUserCard(user, index) {
    // Create card container
    const card = document.createElement('div');
    card.className = 'user-card';
    card.style.animationDelay = `${index * 50}ms`;
    
    // Get user initials for avatar
    const initials = user.name
        .split(' ')
        .map(word => word[0])
        .join('')
        .substring(0, 2)
        .toUpperCase();
    
    // Build card HTML structure
    card.innerHTML = `
        <div class="user-card__header">
            <div class="user-card__avatar">${initials}</div>
            <div>
                <div class="user-card__name">${escapeHTML(user.name)}</div>
                <div class="user-card__username">@${escapeHTML(user.username)}</div>
            </div>
        </div>
        <div class="user-card__body">
            <div class="user-card__item">
                <span class="user-card__icon">📧</span>
                <span class="user-card__label">Email:</span>
                <a href="mailto:${escapeHTML(user.email)}" class="user-card__link user-card__value">
                    ${escapeHTML(user.email)}
                </a>
            </div>
            <div class="user-card__item">
                <span class="user-card__icon">📞</span>
                <span class="user-card__label">Phone:</span>
                <span class="user-card__value">${escapeHTML(user.phone)}</span>
            </div>
            <div class="user-card__item">
                <span class="user-card__icon">🌐</span>
                <span class="user-card__label">Website:</span>
                <a href="https://${escapeHTML(user.website)}" target="_blank" rel="noopener noreferrer" class="user-card__link user-card__value">
                    ${escapeHTML(user.website)}
                </a>
            </div>
            <div class="user-card__item">
                <span class="user-card__icon">🏢</span>
                <span class="user-card__label">Company:</span>
                <span class="user-card__value">${escapeHTML(user.company.name)}</span>
            </div>
            <div class="user-card__item">
                <span class="user-card__icon">📍</span>
                <span class="user-card__label">City:</span>
                <span class="user-card__value">${escapeHTML(user.address.city)}</span>
            </div>
        </div>
    `;
    
    return card;
}

/**
 * Display empty state message
 */
function displayEmptyState() {
    elements.dataContainer.innerHTML = `
        <div class="empty-state">
            <div class="empty-state__icon">📊</div>
            <p class="empty-state__text">No data loaded. Click "Fetch Users" to get started.</p>
        </div>
    `;
}

/**
 * Display error state
 * @param {string} errorMessage - Error message to display
 */
function displayErrorState(errorMessage) {
    elements.dataContainer.innerHTML = `
        <div class="error-container">
            <div class="error-container__icon">⚠️</div>
            <h3 class="error-container__title">Error Loading Data</h3>
            <p class="error-container__message">${escapeHTML(errorMessage)}</p>
        </div>
    `;
}

/**
 * Display loading spinner
 */
function displayLoadingSpinner() {
    elements.dataContainer.innerHTML = `
        <div class="loading-spinner">
            <div class="spinner"></div>
        </div>
    `;
}

/**
 * Show status message
 * @param {string} message - Message to display
 * @param {string} type - Message type (loading, success, error)
 */
function showStatusMessage(message, type) {
    elements.statusMessage.textContent = message;
    elements.statusMessage.className = `status-message ${type} show`;
    
    // Auto-hide success messages after 3 seconds
    if (type === 'success') {
        setTimeout(() => {
            hideStatusMessage();
        }, 3000);
    }
}

/**
 * Hide status message
 */
function hideStatusMessage() {
    elements.statusMessage.classList.remove('show');
}

/**
 * Set loading state and update UI accordingly
 * @param {boolean} isLoading - Loading state
 */
function setLoadingState(isLoading) {
    state.isLoading = isLoading;
    
    // Disable/enable buttons during loading
    elements.fetchBtn.disabled = isLoading;
    elements.clearBtn.disabled = isLoading;
    
    // Show loading spinner
    if (isLoading) {
        displayLoadingSpinner();
    }
}

/**
 * Handle clear data button click
 */
function handleClearData() {
    // Reset state
    state.users = [];
    state.hasError = false;
    
    // Clear UI
    hideStatusMessage();
    displayEmptyState();
    
    // Optional: Show feedback
    showStatusMessage('Data cleared successfully', 'success');
}

/**
 * Escape HTML to prevent XSS attacks
 * @param {string} str - String to escape
 * @returns {string} Escaped string
 */
function escapeHTML(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
}

/**
 * Log application info to console
 */
function logAppInfo() {
    console.log('%c 🚀 REST API Client ', 'background: #4f46e5; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;');
    console.log('📡 API Endpoint:', `${API_CONFIG.baseURL}${API_CONFIG.endpoints.users}`);
    console.log('✅ Application initialized successfully');
    console.log('👩‍💻 Developed by: Shruti Yadav');
}

// Initialize application when DOM is fully loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        init();
        logAppInfo();
    });
} else {
    init();
    logAppInfo();
}
