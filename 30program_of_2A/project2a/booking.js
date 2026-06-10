document.getElementById('bookingForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const bookingData = {
        fullName: this.querySelector('input[type="text"]').value,
        phone: this.querySelector('input[type="tel"]').value,
        email: this.querySelector('input[type="email"]').value,
        guests: this.querySelector('select').value,
        date: this.querySelector('input[type="date"]').value,
        time: this.querySelectorAll('select')[1].value,
        specialRequests: this.querySelector('textarea').value,
        timestamp: new Date().toISOString(),
        status: 'pending'
    };
    
    let bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    bookings.push(bookingData);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    alert('Booking submitted successfully! Total bookings: ' + bookings.length);
    this.reset();
});

function downloadAllBookings() {
    const bookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    const blob = new Blob([JSON.stringify(bookings, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'all-bookings.json';
    a.click();
}
