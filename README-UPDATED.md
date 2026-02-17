# Mohammed Suhail Shaikh - Portfolio Website

A modern, responsive portfolio website built with the MERN stack (MongoDB, Express.js, React.js, Node.js) showcasing the professional profile of Mohammed Suhail Shaikh, a Computer Engineering graduate.

## 🚀 Features

### Core Features
- **Responsive Design**: Mobile-first approach with modern UI/UX
- **Light/Dark Theme Toggle**: Seamless theme switching with persistent preferences
- **Smooth Animations**: Framer Motion powered animations and transitions
- **Modern UI**: Clean, monochromatic design with hover effects
- **SEO Optimized**: Meta tags and semantic HTML structure

### Portfolio Sections
- **Hero Section**: Personal introduction with contact information
- **About Me**: Academic background and achievements
- **Experience & Leadership**: Internships and extra-curricular activities
- **Projects**: Academic and personal projects with filtering
- **Skills**: Technical skills organized by categories
- **Contact**: Contact form and information
- **Publications & Patents**: Research papers and patent information

### Technical Features
- **Full-Stack MERN Application**: Complete backend and frontend
- **RESTful API**: Well-structured API endpoints
- **Database Integration**: MongoDB with Mongoose ODM
- **State Management**: React Context for theme management
- **Responsive Navigation**: Mobile-friendly navigation with hamburger menu
- **Form Handling**: Contact form with validation and feedback

## 🛠️ Tech Stack

### Frontend
- **React.js 18**: Modern React with hooks and functional components
- **Styled Components**: CSS-in-JS styling solution
- **Framer Motion**: Animation library for smooth transitions
- **React Router DOM**: Client-side routing
- **React Icons**: Icon library for UI elements
- **React Intersection Observer**: Scroll-triggered animations

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **MongoDB**: NoSQL database
- **Mongoose**: MongoDB object modeling
- **CORS**: Cross-origin resource sharing
- **Helmet**: Security middleware
- **Rate Limiting**: API request throttling

### Development Tools
- **Nodemon**: Development server with auto-restart
- **ESLint**: Code linting and formatting
- **Git**: Version control

## 📁 Project Structure

```
Suhail Portfolio Website/
├── frontend/                 # React frontend application
│   ├── public/              # Static files
│   ├── src/
│   │   ├── components/      # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── context/         # React context providers
│   │   ├── hooks/           # Custom React hooks
│   │   └── styles/          # Theme and global styles
│   └── package.json
├── backend/                  # Node.js backend application
│   ├── models/              # Mongoose schemas
│   ├── routes/              # API route handlers
│   ├── data/                # Seed data
│   ├── scripts/             # Database scripts
│   └── server.js            # Main server file
└── README files
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud instance)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Suhail Portfolio Website"
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Environment Setup**
   ```bash
   cd ../backend
   cp .env.example .env
   # Edit .env with your MongoDB connection string and other variables
   ```

5. **Database Setup**
   ```bash
   cd backend
   npm run seed
   ```

6. **Start the application**
   
   **Terminal 1 - Backend:**
   ```bash
   cd backend
   npm run dev
   ```
   
   **Terminal 2 - Frontend:**
   ```bash
   cd frontend
   npm start
   ```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📊 Portfolio Content

### Personal Information
- **Name**: Mohammed Suhail Shaikh
- **Email**: mdsuhail2003@gmail.com
- **Phone**: (+91) 8108365111
- **Location**: Kharghar, Navi Mumbai, India

### Education
- **Bachelor of Engineering in Computer Engineering**
  - Institution: SIES Graduate School of Technology - Mumbai University Affiliated
  - Expected Graduation: 2024
  - CGPA: 7.85

- **Diploma of Engineering in Information & Technology**
  - Institution: Bharati Vidyapeeth Institute of Technology - MSBTE Affiliated
  - Graduation Year: 2021
  - Percentage: 97.31%

### Key Projects
1. **Netfortify** - Advanced Remote Network Assessment and Digital Forensics Tool (2023)
2. **MOOC Course Recommendation System** - ML-based recommendation system (2022)
3. **AuthorsView** - Web portal for authors and novelists (2022)
4. **Class Interim** - Classroom Management App (2021)

### Internships
- **YOTTA Data Services** - IT Operations & Cloud Intern (May-June 2023)
- **CMP InfoTech** - Android App Development Intern (May-July 2020)

### Leadership Roles
- President of Placement Committee at SIES GST (2023-2024)
- Training & Development Lead (2023-2024)
- Joint-Secretary of CSI SIESGST Student Chapter (2022-2023)

### Publications & Patents
- 2 Research Papers published in international journals
- 2 Australian Patents issued in 2021

## 🔧 API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/featured` - Get featured projects
- `GET /api/projects/:id` - Get project by ID
- `POST /api/projects` - Create new project
- `PUT /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Skills
- `GET /api/skills` - Get all skills
- `GET /api/skills/category/:category` - Get skills by category
- `GET /api/skills/:id` - Get skill by ID
- `POST /api/skills` - Create new skill
- `PUT /api/skills/:id` - Update skill
- `DELETE /api/skills/:id` - Delete skill

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contact submissions
- `GET /api/contact/:id` - Get contact by ID
- `PUT /api/contact/:id/status` - Update contact status
- `DELETE /api/contact/:id` - Delete contact

## 🎨 Customization

### Theme Colors
The application uses CSS variables for easy theme customization. Edit `frontend/src/styles/theme.js` to modify:
- Primary and secondary colors
- Background colors
- Text colors
- Border colors

### Content Updates
- **Projects**: Update `backend/data/seedData.js` and run `npm run seed`
- **Skills**: Modify skill data in the seed file
- **Personal Info**: Update components in `frontend/src/components/`

### Styling
- **Global Styles**: Modify `frontend/src/styles/GlobalStyles.js`
- **Component Styles**: Edit styled-components in individual components
- **Responsive Design**: Update media queries in components

## 🚀 Deployment

### Frontend Deployment
1. Build the production version:
   ```bash
   cd frontend
   npm run build
   ```
2. Deploy the `build` folder to your hosting service

### Backend Deployment
1. Set environment variables on your hosting platform
2. Deploy the backend folder
3. Update frontend API endpoints to point to production backend

### Database
- Use MongoDB Atlas for cloud database
- Update connection string in environment variables
- Run seed script on production database

## 🐛 Troubleshooting

### Common Issues
1. **MongoDB Connection Error**
   - Check connection string in `.env`
   - Ensure MongoDB service is running

2. **Port Conflicts**
   - Change ports in `.env` file
   - Check if ports 3000/5000 are available

3. **Build Errors**
   - Clear `node_modules` and reinstall
   - Check Node.js version compatibility

4. **API Errors**
   - Verify backend server is running
   - Check CORS configuration
   - Validate API endpoint URLs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 📞 Contact

For questions or support:
- **Email**: mdsuhail2003@gmail.com
- **Phone**: (+91) 8108365111

---

**Built with ❤️ using the MERN Stack**
