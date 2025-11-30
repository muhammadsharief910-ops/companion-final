# Companion - Student Exchange Platform

![Platform](https://img.shields.io/badge/Platform-Web-blue)
![Firebase](https://img.shields.io/badge/Backend-Firebase-orange)
![License](https://img.shields.io/badge/License-MIT-green)

## 📖 Overview

**Companion** is a comprehensive student exchange platform designed specifically for university students at Ajeenkya DY Patil University. It serves as a one-stop solution for students to buy, sell, lend, borrow items, connect with peers, and manage campus-related issues efficiently.

The platform features a modern, responsive design with glassmorphism UI elements, smooth animations, and a vibrant color scheme combining orange and blue tones to create an engaging user experience.

## ✨ Key Features

### 🛍️ Marketplace Features

#### **Rent It - Main Hub**
- **Lend & Borrow**: Short-term sharing of textbooks, tools, and equipment with easy return tracking
- **Buy & Sell**: Permanent exchange marketplace for furniture, electronics, and long-term items with secure listings

#### **Item Management**
- Post items for sale or lending
- Browse available items with detailed information
- Real-time item listings powered by Firebase Firestore
- Item detail modals with comprehensive information
- User-friendly item listing forms

### 👥 Community Features

#### **Lost and Found**
- Report lost items (ID cards, lab manuals, personal belongings)
- Post found items to help reunite them with owners
- Quick connection system between finders and owners
- Searchable database of lost/found items

#### **Complaint Box**
- Anonymous and secure complaint submission
- Report campus infrastructure issues
- Administrative concern reporting
- Student voice amplification system

### 💬 Communication

#### **Real-time Chat**
- Direct messaging between buyers and sellers
- Chat with lenders/borrowers
- Firebase-powered real-time messaging
- Chat history preservation
- Responsive chat interface

### 🔐 Authentication & User Management

- **Firebase Authentication** integration
- Email/Password authentication
- Google Sign-In support
- User profile management
- Secure session handling
- Protected routes for authenticated users

### 📱 User Interface

- **Modern Glassmorphism Design**: Translucent navigation bars with backdrop blur effects
- **Responsive Layout**: Fully responsive across desktop, tablet, and mobile devices
- **Animated Backgrounds**: Dynamic floating shapes for visual appeal
- **Smooth Transitions**: CSS animations and hover effects throughout
- **Consistent Theming**: Orange and blue color scheme across all pages
- **Fixed Navigation**: Sticky navbar with rounded corners
- **Loading States**: Preloader animations for better UX

## 🏗️ Project Structure

```
Companion/
├── index.html              # Landing page with hero section and feature showcase
├── rentit.html            # Main marketplace hub (Lend/Borrow & Buy/Sell)
├── lend-borrow.html       # Lending and borrowing marketplace
├── sell.item.html         # Buy and sell marketplace
├── buy-sell.html          # Alternative buy/sell interface
├── need-request.html      # Borrow request management
├── community.html         # Community hub (Lost & Found, Complaints)
├── lost_and_found.html    # Lost and found items management
├── complaint_box.html     # Anonymous complaint submission
├── chat.html              # Real-time messaging interface
├── profile.html           # User profile and listings management
├── login.html             # Authentication page
├── go.html                # Additional navigation page
├── common.css             # Shared styles across all pages
├── common.js              # Shared JavaScript utilities
├── script.js              # Main application logic
├── community.js           # Community features logic
├── firebase-config.js     # Firebase configuration and exports
└── README.md              # This file
```

## 🚀 Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for Firebase and CDN resources)
- Text editor or IDE (VS Code recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd companion-main/Companion
   ```

2. **Firebase Setup**
   - The project is already configured with Firebase
   - Firebase configuration is in `firebase-config.js`
   - Firestore database for item storage
   - Firebase Authentication for user management

3. **Run the Application**
   
   **Option 1: Using Live Server (Recommended)**
   ```bash
   # Install Live Server extension in VS Code
   # Right-click on index.html and select "Open with Live Server"
   ```

   **Option 2: Using Python HTTP Server**
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Then open http://localhost:8000 in your browser
   ```

   **Option 3: Using Node.js HTTP Server**
   ```bash
   npx http-server -p 8000
   
   # Then open http://localhost:8000 in your browser
   ```

4. **Access the Application**
   - Open your browser and navigate to the local server URL
   - Start with `index.html` for the landing page
   - Navigate to different features using the navbar

## 🎨 Design System

### Color Palette

```css
--primary-orange: #FF8C42    /* Deep Orange - Primary actions */
--secondary-red: #FF5722     /* Red-Orange - Hover states */
--primary-blue: #4A90E2      /* Main Blue - Accents */
--light-bg: #E0F2F7          /* Very Light Blue - Background */
--card-bg: #FFFFFF           /* White - Card backgrounds */
--text-primary: #2C3E50      /* Dark Grey/Blue - Primary text */
--text-secondary: #6C757D    /* Medium Grey - Secondary text */
```

### Typography

- **Headings**: Montserrat (700, 800, 900 weights)
- **Body**: Poppins (300, 400, 500, 600, 700, 800 weights)
- **Icons**: Font Awesome 6.4.0+

### UI Components

- **Glassmorphism Cards**: Translucent backgrounds with blur effects
- **Rounded Corners**: 24-35px border radius for modern look
- **Soft Shadows**: Multi-layered shadows for depth
- **Gradient Buttons**: Orange to red gradient for CTAs
- **Animated Shapes**: Floating background elements
- **Hover Effects**: Scale transforms and color transitions

## 🔧 Technologies Used

### Frontend
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with animations
- **JavaScript (ES6+)**: Modern JavaScript features
- **Font Awesome**: Icon library
- **Google Fonts**: Montserrat & Poppins

### Backend & Services
- **Firebase Authentication**: User authentication
- **Firebase Firestore**: Real-time database
- **Firebase Analytics**: Usage tracking

### Development Tools
- **ES6 Modules**: Modular JavaScript architecture
- **CSS Custom Properties**: Theming system
- **Responsive Design**: Mobile-first approach

## 📄 Page Descriptions

### Landing Page (`index.html`)
- Hero section with animated text arc
- Feature showcase with cards
- Animated background shapes
- Call-to-action buttons
- Responsive navigation

### Rent It Hub (`rentit.html`)
- Two main options: Lend & Borrow, Buy & Sell
- Animated card interactions
- Icon animations (exchange and shopping)
- Preloader animation
- Glassmorphism navbar

### Marketplace Pages
- **Lend-Borrow**: Item lending/borrowing with return tracking
- **Sell Item**: Permanent item sales marketplace
- **Buy-Sell**: Alternative marketplace interface
- **Need Request**: Borrow request management

### Community Pages
- **Community Hub**: Gateway to Lost & Found and Complaint Box
- **Lost and Found**: Report and find lost items
- **Complaint Box**: Anonymous issue reporting

### User Pages
- **Profile**: User information and active listings
- **Chat**: Real-time messaging with other users
- **Login**: Authentication with email/password or Google

## 🔐 Firebase Configuration

The application uses Firebase for:

1. **Authentication**
   - Email/Password sign-up and login
   - Google OAuth integration
   - Session management
   - User profile updates

2. **Firestore Database**
   - Items collection (for sale/lending)
   - Requests collection (borrow requests)
   - Lost items collection
   - Found items collection
   - Complaints collection
   - Chat messages collection

3. **Real-time Updates**
   - Live item listings
   - Real-time chat messages
   - Instant notifications

## 🌐 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ⚠️ IE11 (not supported)

## 📱 Responsive Breakpoints

```css
/* Mobile */
@media (max-width: 768px) {
  /* Adjusted layouts, hidden navigation links, smaller fonts */
}

/* Tablet */
@media (min-width: 769px) and (max-width: 1024px) {
  /* Optimized for tablet viewing */
}

/* Desktop */
@media (min-width: 1025px) {
  /* Full desktop experience */
}
```

## 🔒 Security Features

- Firebase Authentication for secure user management
- Protected routes requiring authentication
- Secure Firestore rules (configured on Firebase console)
- Anonymous complaint submission for privacy
- Input validation on all forms

## 🚧 Future Enhancements

- [ ] Image upload for item listings
- [ ] Advanced search and filtering
- [ ] User ratings and reviews
- [ ] Push notifications
- [ ] Email notifications
- [ ] Payment integration
- [ ] Mobile app (React Native/Flutter)
- [ ] Admin dashboard
- [ ] Analytics dashboard
- [ ] Multi-language support

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 Code Style Guidelines

- Use consistent indentation (2 spaces)
- Follow ES6+ JavaScript standards
- Use semantic HTML5 elements
- Keep CSS organized by component
- Comment complex logic
- Use meaningful variable names

## 🐛 Known Issues

- Navigation links hidden on mobile (intentional for space)
- Some pages may require manual refresh for Firebase updates
- Chat feature requires both users to be online

## 📞 Support

For support, please contact:
- Email: support@companion.edu
- Campus: Ajeenkya DY Patil University

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Ajeenkya DY Patil University for inspiration
- Firebase for backend infrastructure
- Font Awesome for icons
- Google Fonts for typography
- All contributors and testers

## 📊 Project Status

**Status**: Active Development 🚀

Last Updated: November 2025

---

**Made with ❤️ for Students by Students**

© 2025 Companion - Student Exchange Platform. All rights reserved.
