================================================================================
                    STEAK HOUSE RESTAURANT WEBSITE
                        Project Documentation
================================================================================

PROJECT OVERVIEW
----------------
A premium restaurant website for "Steak House" featuring a complete booking 
management system with customer-facing booking forms and an admin panel for 
managing reservations.

FEATURES
--------
1. Customer Features:
   - Browse restaurant information (Home, About, Menu, Contact pages)
   - Online table booking system
   - Responsive design for all devices
   - Premium dark theme with gold accents

2. Admin Features:
   - Secure login system (Username: shahan, Password: admin123)
   - View all bookings in organized table format
   - Filter bookings by status (All, Pending, Accepted, Rejected)
   - Accept or reject pending reservations
   - Edit booking details (name, phone, email, guests, date, time)
   - View complete booking information
   - Session-based authentication

TECHNOLOGIES USED
-----------------
- HTML5
- CSS3 (Custom styling with CSS variables)
- JavaScript (Vanilla JS)
- Bootstrap 5.3.2
- Google Fonts (Playfair Display, Poppins)
- Bootstrap Icons
- LocalStorage for data persistence
- SessionStorage for admin authentication

FILE STRUCTURE
--------------
project2a/
├── index.html          - Homepage with hero section and testimonials
├── about.html          - About page
├── menu.html           - Menu page
├── contact.html        - Contact page
├── booking.html        - Customer booking form
├── admin.html          - Admin panel with login
├── css/
│   ├── project.css     - Main stylesheet
│   ├── booking.css     - Booking form styles
│   └── admin.css       - Admin panel styles
├── js/
│   ├── booking.js      - Booking form functionality
│   └── admin.js        - Admin panel functionality
└── images/             - All website images

COLOR SCHEME
------------
- Primary Background: #232533 (Dark Blue-Gray)
- Accent Color: #f2b26a (Gold)
- Text Light: #d1d1d1 (Light Gray)
- White: #ffffff

ADMIN CREDENTIALS
-----------------
Username: shahan
Password: admin123

HOW TO USE
----------
1. Customer Booking:
   - Open booking.html
   - Fill in all required fields
   - Click "RESERVE TABLE"
   - Booking is saved with "pending" status

2. Admin Access:
   - Open admin.html
   - Login with credentials (shahan/admin123)
   - View all bookings in the table
   - Use filter buttons to sort by status
   - Click "Accept" or "Reject" for pending bookings
   - Click "Edit" to modify booking details
   - Click "View" to see complete booking information
   - Click "Logout" to exit admin panel

DATA STORAGE
------------
- All bookings are stored in browser's localStorage
- Admin session is maintained in sessionStorage
- Data persists until browser cache is cleared

BOOKING STATUS WORKFLOW
-----------------------
1. New Booking → Status: "Pending" (Yellow badge)
2. Admin Accepts → Status: "Accepted" (Green badge)
3. Admin Rejects → Status: "Rejected" (Red badge)

KEY FUNCTIONALITIES
-------------------
1. Booking System:
   - Form validation
   - Automatic timestamp
   - Status tracking
   - Data persistence

2. Admin Panel:
   - Secure authentication
   - Real-time data display
   - CRUD operations (Create, Read, Update, Delete)
   - Filter and search capabilities
   - Modal-based editing

3. Responsive Design:
   - Mobile-friendly navigation
   - Responsive tables
   - Adaptive layouts
   - Touch-friendly buttons

BROWSER COMPATIBILITY
---------------------
- Chrome (Recommended)
- Firefox
- Safari
- Edge
- Opera

FUTURE ENHANCEMENTS
-------------------
- Backend integration with database
- Email notifications for bookings
- Payment gateway integration
- Multi-admin support
- Advanced search and filtering
- Export bookings to CSV/PDF
- Calendar view for bookings
- Customer booking history

DESIGN HIGHLIGHTS
-----------------
- Elegant serif typography (Playfair Display)
- Parallax scrolling effects
- Smooth transitions and hover effects
- Professional color palette
- Consistent theme across all pages
- Glassmorphism effects on forms

NOTES
-----
- This is a front-end only project using localStorage
- No server-side processing required
- All data is stored locally in the browser
- Perfect for demonstration and portfolio purposes

CREDITS
-------
Developed as a restaurant management system project
Theme: Premium Steak House
Design: Modern dark theme with gold accents

================================================================================
                            END OF DOCUMENTATION
================================================================================
