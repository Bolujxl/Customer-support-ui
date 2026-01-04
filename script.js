// Mock Data
const mockTickets = [
    {
        id: 'TKT-001',
        title: 'Unable to process payment',
        customer: {
            name: 'Sarah Johnson',
            email: 'sarah.j@email.com',
            avatar: 'SJ'
        },
        priority: 'high',
        status: 'open',
        category: 'Payment',
        lastMessage: 'I keep getting an error when trying to checkout...',
        timestamp: '2 min ago',
        unread: true,
        messages: [
            { id: '1', sender: 'Sarah Johnson', content: 'I keep getting an error when trying to checkout with my credit card. The error code is #4521', timestamp: '10:45 AM', isAgent: false },
            { id: '2', sender: 'Support Agent', content: 'Hi Sarah, I understand you\'re having trouble with payment. Let me look into this for you.', timestamp: '10:47 AM', isAgent: true },
            { id: '3', sender: 'Sarah Johnson', content: 'Thank you! I really need to complete this order today.', timestamp: '10:48 AM', isAgent: false }
        ]
    },
    {
        id: 'TKT-002',
        title: 'Product damaged during shipping',
        customer: {
            name: 'Michael Chen',
            email: 'mchen@email.com',
            avatar: 'MC'
        },
        priority: 'high',
        status: 'in-progress',
        category: 'Shipping',
        lastMessage: 'The package arrived but the item was broken...',
        timestamp: '15 min ago',
        unread: false,
        messages: [
            { id: '1', sender: 'Michael Chen', content: 'The package arrived but the item was broken. Order #12345', timestamp: '9:30 AM', isAgent: false },
            { id: '2', sender: 'Support Agent', content: 'I\'m sorry to hear that. I\'ll arrange a replacement immediately.', timestamp: '9:35 AM', isAgent: true }
        ]
    },
    {
        id: 'TKT-003',
        title: 'Question about product features',
        customer: {
            name: 'Emily Rodriguez',
            email: 'emily.r@email.com',
            avatar: 'ER'
        },
        priority: 'medium',
        status: 'open',
        category: 'Product',
        lastMessage: 'Does this product support wireless charging?',
        timestamp: '1 hour ago',
        unread: true,
        messages: [
            { id: '1', sender: 'Emily Rodriguez', content: 'Does this product support wireless charging? I can\'t find this info in the specs.', timestamp: '9:15 AM', isAgent: false }
        ]
    },
    {
        id: 'TKT-004',
        title: 'Refund request for cancelled order',
        customer: {
            name: 'David Thompson',
            email: 'dthompson@email.com',
            avatar: 'DT'
        },
        priority: 'medium',
        status: 'in-progress',
        category: 'Refund',
        lastMessage: 'I cancelled my order but haven\'t received the refund...',
        timestamp: '2 hours ago',
        unread: false,
        messages: [
            { id: '1', sender: 'David Thompson', content: 'I cancelled my order 5 days ago but haven\'t received the refund yet.', timestamp: '8:45 AM', isAgent: false },
            { id: '2', sender: 'Support Agent', content: 'Let me check the status of your refund. Refunds typically take 5-7 business days.', timestamp: '8:50 AM', isAgent: true }
        ]
    },
    {
        id: 'TKT-005',
        title: 'Account login issues',
        customer: {
            name: 'Jessica Martinez',
            email: 'jmartinez@email.com',
            avatar: 'JM'
        },
        priority: 'low',
        status: 'resolved',
        category: 'Account',
        lastMessage: 'Perfect! I can log in now. Thanks!',
        timestamp: '3 hours ago',
        unread: false,
        messages: [
            { id: '1', sender: 'Jessica Martinez', content: 'I can\'t seem to log into my account. Password reset isn\'t working.', timestamp: '7:30 AM', isAgent: false },
            { id: '2', sender: 'Support Agent', content: 'I\'ve manually reset your password. Check your email for the new temporary password.', timestamp: '7:35 AM', isAgent: true },
            { id: '3', sender: 'Jessica Martinez', content: 'Perfect! I can log in now. Thanks!', timestamp: '7:40 AM', isAgent: false }
        ]
    },
    {
        id: 'TKT-006',
        title: 'Billing discrepancy',
        customer: {
            name: 'Robert Kim',
            email: 'rkim@email.com',
            avatar: 'RK'
        },
        priority: 'high',
        status: 'open',
        category: 'Billing',
        lastMessage: 'I was charged twice for the same order...',
        timestamp: '4 hours ago',
        unread: true,
        messages: [
            { id: '1', sender: 'Robert Kim', content: 'I was charged twice for the same order. This is urgent!', timestamp: '6:45 AM', isAgent: false }
        ]
    },
    {
        id: 'TKT-007',
        title: 'Subscription cancellation',
        customer: {
            name: 'Amanda White',
            email: 'awhite@email.com',
            avatar: 'AW'
        },
        priority: 'low',
        status: 'closed',
        category: 'Subscription',
        lastMessage: 'Thank you for your help!',
        timestamp: '1 day ago',
        unread: false,
        messages: [
            { id: '1', sender: 'Amanda White', content: 'How do I cancel my subscription?', timestamp: 'Yesterday 3:00 PM', isAgent: false },
            { id: '2', sender: 'Support Agent', content: 'I can help you with that. Your subscription has been cancelled.', timestamp: 'Yesterday 3:05 PM', isAgent: true },
            { id: '3', sender: 'Amanda White', content: 'Thank you for your help!', timestamp: 'Yesterday 3:10 PM', isAgent: false }
        ]
    }
];

// State
let currentTicket = null;
let filteredTickets = [...mockTickets];

// DOM Elements
const ticketListEl = document.getElementById('ticket-list');
const searchInput = document.getElementById('search-input');
const statusFilter = document.getElementById('status-filter');
const priorityFilter = document.getElementById('priority-filter');
const conversationPreview = document.getElementById('conversation-preview');
const noTicketMsg = document.getElementById('no-ticket-msg');
const messageInput = document.getElementById('message-input');
const sendButton = document.getElementById('send-button');

// Initialize
function init() {
    updateStats();
    renderTickets();
    
    // Select first ticket by default
    if (mockTickets.length > 0) {
        selectTicket(mockTickets[0]);
    }

    // Event Listeners
    searchInput.addEventListener('input', handleFilter);
    statusFilter.addEventListener('change', handleFilter);
    priorityFilter.addEventListener('change', handleFilter);
    sendButton.addEventListener('click', handleSendMessage);
    messageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    });
}

// Update Header Stats
function updateStats() {
    const openCount = mockTickets.filter(t => t.status === 'open').length;
    const inProgressCount = mockTickets.filter(t => t.status === 'in-progress').length;
    const unreadCount = mockTickets.filter(t => t.unread).length;

    document.getElementById('stat-open').textContent = openCount;
    document.getElementById('stat-progress').textContent = inProgressCount;
    document.getElementById('stat-unread').textContent = unreadCount;
}

// Filter Tickets
function handleFilter() {
    const searchQuery = searchInput.value.toLowerCase();
    const status = statusFilter.value;
    const priority = priorityFilter.value;

    filteredTickets = mockTickets.filter(ticket => {
        const matchesSearch = searchQuery === '' || 
            ticket.title.toLowerCase().includes(searchQuery) ||
            ticket.customer.name.toLowerCase().includes(searchQuery) ||
            ticket.id.toLowerCase().includes(searchQuery);
        
        const matchesStatus = status === 'all' || ticket.status === status;
        const matchesPriority = priority === 'all' || ticket.priority === priority;

        return matchesSearch && matchesStatus && matchesPriority;
    });

    renderTickets();
}

// Render Ticket List
function renderTickets() {
    if (filteredTickets.length === 0) {
        ticketListEl.innerHTML = '<div class="empty-state"><p>No tickets found</p></div>';
        return;
    }

    ticketListEl.innerHTML = filteredTickets.map(ticket => `
        <div class="ticket-card ${currentTicket?.id === ticket.id ? 'selected' : ''} ${ticket.unread ? 'unread' : ''}" 
             data-ticket-id="${ticket.id}"
             onclick="selectTicketById('${ticket.id}')">
            <div class="ticket-card-header">
                <div class="customer-info">
                    <div class="customer-avatar">${ticket.customer.avatar}</div>
                    <div class="customer-details">
                        <div class="customer-name">${ticket.customer.name}</div>
                        <div class="customer-email">${ticket.customer.email}</div>
                    </div>
                </div>
                <div class="ticket-meta">
                    <span class="ticket-id">${ticket.id}</span>
                    <span class="priority-badge priority-${ticket.priority}">${ticket.priority}</span>
                </div>
            </div>
            <div class="ticket-card-body">
                <h3 class="ticket-title">${ticket.title}</h3>
                <p class="ticket-preview">${ticket.lastMessage}</p>
            </div>
            <div class="ticket-card-footer">
                <div class="ticket-badges">
                    <span class="status-badge status-${ticket.status}">${ticket.status.replace('-', ' ')}</span>
                    <span class="category-badge">
                        <i data-lucide="tag" style="width: 12px; height: 12px;"></i>
                        ${ticket.category}
                    </span>
                </div>
                <div class="ticket-timestamp">
                    <i data-lucide="clock" style="width: 12px; height: 12px;"></i>
                    ${ticket.timestamp}
                </div>
            </div>
            ${ticket.unread ? '<div class="unread-indicator"></div>' : ''}
        </div>
    `).join('');

    // Reinitialize icons after rendering
    lucide.createIcons();
}

// Select Ticket
function selectTicketById(ticketId) {
    const ticket = mockTickets.find(t => t.id === ticketId);
    if (ticket) {
        selectTicket(ticket);
    }
}

function selectTicket(ticket) {
    currentTicket = ticket;
    renderTickets();
    renderConversation(ticket);
}

// Get Status Icon
function getStatusIcon(status) {
    const icons = {
        'open': 'alert-circle',
        'in-progress': 'clock',
        'resolved': 'check-circle',
        'closed': 'check-circle'
    };
    return icons[status] || 'alert-circle';
}

// Render Conversation
function renderConversation(ticket) {
    noTicketMsg.style.display = 'none';
    conversationPreview.style.display = 'flex';

    // Update header
    document.getElementById('conv-avatar').textContent = ticket.customer.avatar;
    document.getElementById('conv-name').textContent = ticket.customer.name;
    document.getElementById('conv-email').textContent = ticket.customer.email;
    document.getElementById('conv-ticket-id').textContent = ticket.id;
    document.getElementById('conv-category').textContent = ticket.category;
    document.getElementById('conv-title').textContent = ticket.title;

    // Update status badge
    const statusBadge = document.getElementById('conv-status');
    statusBadge.className = `status-badge status-${ticket.status}`;
    statusBadge.innerHTML = `
        <i data-lucide="${getStatusIcon(ticket.status)}" style="width: 16px; height: 16px;"></i>
        <span>${ticket.status.replace('-', ' ')}</span>
    `;

    // Update priority badge
    const priorityBadge = document.getElementById('conv-priority');
    priorityBadge.className = `priority-badge priority-${ticket.priority}`;
    priorityBadge.textContent = ticket.priority;

    // Render messages
    const messagesEl = document.getElementById('conversation-messages');
    messagesEl.innerHTML = ticket.messages.map(msg => `
        <div class="message ${msg.isAgent ? 'message-agent' : ''}">
            <div class="message-avatar">${msg.isAgent ? 'SA' : ticket.customer.avatar}</div>
            <div class="message-content">
                <div class="message-header">
                    <span class="message-sender">${msg.sender}</span>
                    <span class="message-timestamp">${msg.timestamp}</span>
                </div>
                <div class="message-text">${msg.content}</div>
            </div>
        </div>
    `).join('');

    // Scroll to bottom
    messagesEl.scrollTop = messagesEl.scrollHeight;

    // Reinitialize icons
    lucide.createIcons();
}

// Send Message
function handleSendMessage() {
    const message = messageInput.value.trim();
    if (!message || !currentTicket) return;

    // Add message to current ticket
    const newMessage = {
        id: Date.now().toString(),
        sender: 'Support Agent',
        content: message,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
        isAgent: true
    };

    currentTicket.messages.push(newMessage);
    
    // Update last message in ticket
    currentTicket.lastMessage = message;
    currentTicket.timestamp = 'Just now';

    // Clear input
    messageInput.value = '';

    // Re-render
    renderConversation(currentTicket);
    renderTickets();
}

// Initialize on load
document.addEventListener('DOMContentLoaded', init);
