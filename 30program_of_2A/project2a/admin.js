const ADMIN_CREDENTIALS = {
    username: 'shahan',
    password: 'admin123'
};

let currentFilter = 'all';

// Check login on page load
document.addEventListener('DOMContentLoaded', function() {
    const isLoggedIn = sessionStorage.getItem('adminLoggedIn');
    if (isLoggedIn === 'true') {
        showAdminPanel();
    }
    
    document.getElementById('loginForm')?.addEventListener('submit', handleLogin);
});

function handleLogin(e) {
    e.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
        sessionStorage.setItem('adminLoggedIn', 'true');
        sessionStorage.setItem('adminName', username);
        showAdminPanel();
    } else {
        alert('Invalid credentials!');
    }
}

function showAdminPanel() {
    document.getElementById('loginSection').style.display = 'none';
    document.getElementById('adminSection').style.display = 'block';
    document.getElementById('adminName').textContent = sessionStorage.getItem('adminName');
    loadBookings();
}

function logout() {
    sessionStorage.removeItem('adminLoggedIn');
    sessionStorage.removeItem('adminName');
    document.getElementById('loginSection').style.display = 'block';
    document.getElementById('adminSection').style.display = 'none';
    document.getElementById('loginForm').reset();
}

function loadBookings() {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const tableBody = document.getElementById('bookingsTableBody');
    const noBookings = document.getElementById('noBookings');
    
    // Add status to old bookings if not present
    bookings.forEach((booking, index) => {
        if (!booking.status) {
            booking.status = 'pending';
            booking.id = index + 1;
        }
    });
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    // Filter bookings
    const filteredBookings = currentFilter === 'all' 
        ? bookings 
        : bookings.filter(b => b.status === currentFilter);
    
    if (filteredBookings.length === 0) {
        tableBody.innerHTML = '';
        noBookings.style.display = 'block';
        return;
    }
    
    noBookings.style.display = 'none';
    tableBody.innerHTML = filteredBookings.map((booking, index) => {
        const actualIndex = bookings.indexOf(booking);
        return `
            <tr>
                <td>${actualIndex + 1}</td>
                <td>${booking.fullName}</td>
                <td>${booking.phone}</td>
                <td>${booking.email}</td>
                <td>${booking.guests}</td>
                <td>${booking.date}</td>
                <td>${booking.time}</td>
                <td><span class="status-badge status-${booking.status}">${booking.status}</span></td>
                <td>
                    ${booking.status === 'pending' ? `
                        <button class="action-btn btn-accept" onclick="updateStatus(${actualIndex}, 'accepted')">Accept</button>
                        <button class="action-btn btn-reject" onclick="updateStatus(${actualIndex}, 'rejected')">Reject</button>
                    ` : ''}
                    <button class="action-btn btn-edit" onclick="openEditModal(${actualIndex})">Edit</button>
                    <button class="action-btn btn-view" onclick="viewBooking(${actualIndex})">View</button>
                </td>
            </tr>
        `;
    }).join('');
}

function updateStatus(index, status) {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings[index].status = status;
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    alert(`Booking ${status === 'accepted' ? 'accepted' : 'rejected'} successfully!`);
    loadBookings();
}

function viewBooking(index) {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const booking = bookings[index];
    
    const details = `
Booking Details:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
ID: ${index + 1}
Name: ${booking.fullName}
Phone: ${booking.phone}
Email: ${booking.email}
Guests: ${booking.guests}
Date: ${booking.date}
Time: ${booking.time}
Status: ${booking.status || 'pending'}
Special Requests: ${booking.specialRequests || 'None'}
Booked On: ${new Date(booking.timestamp).toLocaleString()}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
    `;
    
    alert(details);
}

function filterBookings(filter) {
    currentFilter = filter;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    loadBookings();
}

function openEditModal(index) {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const booking = bookings[index];
    
    document.getElementById('editIndex').value = index;
    document.getElementById('editName').value = booking.fullName;
    document.getElementById('editPhone').value = booking.phone;
    document.getElementById('editEmail').value = booking.email;
    document.getElementById('editGuests').value = booking.guests;
    document.getElementById('editDate').value = booking.date;
    document.getElementById('editTime').value = booking.time;
    
    document.getElementById('editModal').style.display = 'flex';
}

function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
    document.getElementById('editForm').reset();
}

document.getElementById('editForm')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const index = parseInt(document.getElementById('editIndex').value);
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    
    bookings[index].fullName = document.getElementById('editName').value;
    bookings[index].phone = document.getElementById('editPhone').value;
    bookings[index].email = document.getElementById('editEmail').value;
    bookings[index].guests = document.getElementById('editGuests').value;
    bookings[index].date = document.getElementById('editDate').value;
    bookings[index].time = document.getElementById('editTime').value;
    
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    alert('Booking updated successfully!');
    closeEditModal();
    loadBookings();
});
