// script.js - Last Lecture Banner Interactive Controller
// =========================================================

/**
 * Last Lecture Banner - Lifetime Explorations
 * Features:
 * - Add items to exploration list from input
 * - Toggle between elegant fonts (Playfair Display ↔ Inter)
 * - Toggle bold text styling
 * - Smooth animations and hover effects
 * - Professional responsive design
 * - Pre-populated inspirational items
 */

document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const itemInput = document.getElementById('itemInput');
    const addItemBtn = document.getElementById('addItemBtn');
    const explorationList = document.getElementById('explorationList');
    const fontBtn = document.getElementById('fontBtn');
    const boldBtn = document.getElementById('boldBtn');

    // State Management
    let currentFont = 'inter'; // 'playfair' or 'inter'
    let isBoldActive = false;
    let itemCount = 0;

    // Pre-populated inspirational items
    const defaultItems = [
        "Master a new language fluently",
        "Visit every continent on Earth",
        "Write and publish a book",
        "Learn to play a musical instrument",
        "Run a marathon",
        "Start a meaningful charity",
        "Build something that helps others",
        "Experience zero gravity",
        "Live abroad for a year",
        "Master public speaking"
    ];

    /**
     * Initialize the application
     */
    function init() {
        populateDefaultItems();
        setupEventListeners();
        updateButtonStates();
    }

    /**
     * Add default inspirational items
     */
    function populateDefaultItems() {
        defaultItems.forEach(item => addListItem(item));
    }

    /**
     * Setup all event listeners
     */
    function setupEventListeners() {
        // Add item button
        addItemBtn.addEventListener('click', addItemFromInput);
        
        // Enter key support for input
        itemInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                addItemFromInput();
            }
        });

        // Style buttons
        fontBtn.addEventListener('click', toggleFont);
        boldBtn.addEventListener('click', toggleBold);

        // Input focus management
        itemInput.addEventListener('focus', function() {
            this.parentElement.style.transform = 'scale(1.02)';
        });
        
        itemInput.addEventListener('blur', function() {
            this.parentElement.style.transform = 'scale(1)';
        });
    }

    /**
     * Add new item from input field
     */
    function addItemFromInput() {
        const text = itemInput.value.trim();
        
        if (text && text.length > 0) {
            addListItem(text);
            itemInput.value = '';
            itemInput.focus();
            itemInput.blur(); // Trigger animation reset
        }
    }

    /**
     * Create and add new list item
     * @param {string} text - Item text
     */
    function addListItem(text) {
        const li = document.createElement('li');
        li.className = `list-item font-${currentFont} ${isBoldActive ? 'font-bold' : ''}`;
        li.dataset.itemId = ++itemCount;
        li.innerHTML = `
            <span class="item-text">${escapeHtml(text)}</span>
            <button class="delete-btn" title="Remove item">
                <span class="delete-icon">×</span>
            </button>
        `;
        
        // Add animations
        li.style.opacity = '0';
        li.style.transform = 'translateX(-20px)';
        
        explorationList.appendChild(li);
        
        // Animate in
        requestAnimationFrame(() => {
            li.style.transition = 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)';
            li.style.opacity = '1';
            li.style.transform = 'translateX(0)';
        });
        
        // Delete functionality
        li.querySelector('.delete-btn').addEventListener('click', function(e) {
            e.stopPropagation();
            deleteItem(li);
        });
        
        // Apply current styles
        updateItemStyles(li);
    }

    /**
     * Delete list item with animation
     * @param {HTMLElement} item - List item element
     */
    function deleteItem(item) {
        item.style.transition = 'all 0.3s ease';
        item.style.opacity = '0';
        item.style.transform = 'translateX(20px)';
        
        setTimeout(() => {
            if (item.parentNode) {
                item.parentNode.removeChild(item);
            }
        }, 300);
    }

    /**
     * Toggle between font families
     */
    function toggleFont() {
        currentFont = currentFont === 'inter' ? 'playfair' : 'inter';
        updateAllItemsFont();
        updateButtonStates();
    }

    /**
     * Toggle bold styling
     */
    function toggleBold() {
        isBoldActive = !isBoldActive;
        updateAllItemsBold();
        updateButtonStates();
    }

    /**
     * Update font for all items
     */
    function updateAllItemsFont() {
        document.querySelectorAll('.list-item').forEach(item => {
            item.className = item.className.replace(/font-(inter|playfair)/g, '');
            item.classList.add(`font-${currentFont}`);
        });
    }

    /**
     * Update bold styling for all items
     */
    function updateAllItemsBold() {
        document.querySelectorAll('.list-item').forEach(item => {
            item.classList.toggle('font-bold', isBoldActive);
        });
    }

    /**
     * Update single item styles
     * @param {HTMLElement} item - List item element
     */
    function updateItemStyles(item) {
        item.classList.remove('font-inter', 'font-playfair');
        item.classList.add(`font-${currentFont}`);
        item.classList.toggle('font-bold', isBoldActive);
    }

    /**
     * Update button active states
     */
    function updateButtonStates() {
        // Font button
        fontBtn.classList.toggle('active', currentFont === 'playfair');
        fontBtn.innerHTML = `<span class="btn-icon">Aa</span>${currentFont === 'playfair' ? 'Inter Font' : 'Playfair Font'}`;
        
        // Bold button
        boldBtn.classList.toggle('active', isBoldActive);
    }

    /**
     * Escape HTML to prevent XSS
     * @param {string} str - Input string
     * @returns {string} Escaped string
     */
    function escapeHtml(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    /**
     * Clear all items
     */
    window.clearAll = function() {
        if (confirm('Clear all explorations? This cannot be undone.')) {
            explorationList.innerHTML = '';
            itemCount = 0;
        }
    };

    // Initialize application
    init();

    // Debug info
    console.log('🌟 Last Lecture Banner initialized!');
    console.log('💡 Features: Add items (Enter/+), Toggle fonts, Toggle bold, Hover effects');
    console.log('⌨️  Keyboard: Enter to add item');
});