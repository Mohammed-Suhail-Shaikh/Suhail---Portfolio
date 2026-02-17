# Suhail Shaikh - Portfolio Website (MERN Stack)

A modern, responsive portfolio website built with the MERN stack (MongoDB, Express.js, React.js, Node.js) featuring a monochromatic theme with light/dark mode toggle and smooth animations.

## ✨ Features

- **Full-Stack Architecture**: MERN stack with MongoDB database
- **Responsive Design**: Mobile-first approach with responsive grid layouts
- **Theme Toggle**: Light and dark mode with persistent preference storage
- **Smooth Animations**: Framer Motion animations and CSS transitions
- **Interactive Elements**: Hover effects, skill bars, and timeline animations
- **Contact Form**: Functional contact form with backend validation
- **API Endpoints**: RESTful API for projects, skills, and contact submissions
- **Performance Optimized**: Optimized animations and efficient data fetching
- **Accessibility**: Keyboard navigation support and ARIA labels

## 🚀 Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - Authentication (future feature)
- **Multer** - File upload handling
- **Helmet** - Security middleware
- **CORS** - Cross-origin resource sharing

### Frontend
- **React.js** - JavaScript library for building user interfaces
- **React Router** - Client-side routing
- **Styled Components** - CSS-in-JS styling
- **Framer Motion** - Animation library
- **Axios** - HTTP client
- **React Icons** - Icon library

## 📁 Project Structure

```
Suhail Portfolio Website/
├── backend/                 # Node.js/Express backend
│   ├── models/             # MongoDB models
│   │   ├── Contact.js      # Contact form model
│   │   ├── Project.js      # Project model
│   │   └── Skill.js        # Skill model
│   ├── routes/             # API routes
│   │   ├── contact.js      # Contact endpoints
│   │   ├── projects.js     # Project endpoints
│   │   └── skills.js       # Skill endpoints
│   ├── server.js           # Main server file
│   ├── package.json        # Backend dependencies
│   └── env.example         # Environment variables template
├── frontend/                # React frontend
│   ├── public/             # Static files
│   ├── src/                # Source code
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── hooks/          # Custom hooks
│   │   ├── context/        # React context
│   │   ├── styles/         # Styled components
│   │   ├── utils/          # Utility functions
│   │   ├── App.js          # Main app component
│   │   └── index.js        # Entry point
│   └── package.json        # Frontend dependencies
└── README-MERN.md          # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

### Installation

#### 1. Clone the repository
```bash
git clone <repository-url>
cd "Suhail Portfolio Website"
```

#### 2. Backend Setup
```bash
cd backend
npm install
cp env.example .env
```

Edit the `.env` file with your configuration:
```env
MONGODB_URI=mongodb://localhost:27017/portfolio
PORT=5000
NODE_ENV=development
JWT_SECRET=your_jwt_secret_here
```

Start the backend server:
```bash
npm run dev
```

#### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

Start the React development server:
```bash
npm start
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 🗄️ Database Setup

### MongoDB Connection
The application connects to MongoDB using the connection string in your `.env` file. You can use:
- **Local MongoDB**: `mongodb://localhost:27017/portfolio`
- **MongoDB Atlas**: Your Atlas connection string

### Database Collections
The application automatically creates the following collections:
- **contacts** - Contact form submissions
- **projects** - Portfolio projects
- **skills** - Technical skills and competencies

## 📡 API Endpoints

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contacts (admin)
- `GET /api/contact/:id` - Get contact by ID
- `PUT /api/contact/:id/status` - Update contact status
- `DELETE /api/contact/:id` - Delete contact

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/featured` - Get featured projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create new project (admin)
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Skills
- `GET /api/skills` - Get all skills
- `GET /api/skills/category/:category` - Get skills by category
- `GET /api/skills/:id` - Get skill by ID
- `POST /api/skills` - Create new skill (admin)
- `PUT /api/skills/:id` - Update skill
- `DELETE /api/skills/:id` - Delete skill

## 🎨 Customization

### Adding New Projects
1. Use the API endpoint `POST /api/projects`
2. Include required fields: title, description, technologies
3. Optional fields: imageUrl, githubUrl, liveUrl, category

### Adding New Skills
1. Use the API endpoint `POST /api/skills`
2. Include required fields: name, category, proficiency
3. Optional fields: icon, description, order

### Modifying Themes
Edit the theme files in `frontend/src/styles/theme.js` to customize colors, spacing, and other design tokens.

## 📱 Responsive Design

The website is fully responsive with breakpoints:
- **Mobile**: Below 768px
- **Tablet**: 768px to 1024px
- **Desktop**: Above 1024px

## 🚀 Deployment

### Backend Deployment
1. Set environment variables for production
2. Use PM2 or similar process manager
3. Deploy to platforms like Heroku, DigitalOcean, or AWS

### Frontend Deployment
1. Build the production version: `npm run build`
2. Deploy the `build` folder to platforms like Netlify, Vercel, or AWS S3

### Environment Variables for Production
```env
MONGODB_URI=your_production_mongodb_uri
NODE_ENV=production
JWT_SECRET=your_secure_jwt_secret
PORT=5000
```

## 🔧 Development

### Available Scripts

#### Backend
- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon

#### Frontend
- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run tests
- `npm run eject` - Eject from Create React App

### Code Style
- Use ES6+ features
- Follow React best practices
- Use meaningful variable and function names
- Add comments for complex logic

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Check if MongoDB is running
   - Verify connection string in `.env`
   - Ensure network access if using Atlas

2. **Port Already in Use**
   - Change port in `.env` file
   - Kill processes using the port

3. **CORS Issues**
   - Check backend CORS configuration
   - Verify frontend proxy settings

4. **Build Errors**
   - Clear node_modules and reinstall
   - Check for syntax errors
   - Verify all dependencies are installed

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 📞 Support

For support and questions:
- Create an issue in the repository
- Check the troubleshooting section
- Review the API documentation

## 🔮 Future Enhancements

- **Authentication System**: Admin panel for managing content
- **Blog Section**: Add a blog feature
- **Image Upload**: Cloud storage integration
- **Email Notifications**: Contact form email alerts
- **Analytics**: Visitor tracking and insights
- **SEO Optimization**: Meta tags and structured data
- **PWA Features**: Offline support and app-like experience

---

**Note**: This MERN stack version provides a robust foundation for a professional portfolio website with database persistence, API endpoints, and modern frontend architecture. The modular structure makes it easy to extend and customize according to your needs.
