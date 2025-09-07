# Movie Ticket Booking Website

A modern, responsive movie ticket booking website built with Node.js, Express.js, and EJS templating engine.

## Features

- **Home Page**: Movie ticket booking form with featured movies grid
- **About Us Page**: Information about the company and services
- **Contact Page**: Contact form for customer inquiries
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Modern UI**: Clean, gradient-based design with smooth animations
- **Form Handling**: Server-side form processing with JSON responses

## Screenshots

The website includes:
- A booking form with name and seat selection
- A movies grid showcasing featured films
- Clean navigation between pages
- Contact form with pre-filled sample data
- Responsive design that works on all devices

## Installation

1. **Clone or download the project files**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```
   Or for production:
   ```bash
   npm start
   ```

4. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

## Project Structure

```
movie-ticket-booking/
├── server.js              # Main server file
├── package.json           # Dependencies and scripts
├── views/                 # EJS templates
│   ├── layout.ejs        # Base layout template
│   ├── index.ejs         # Home page
│   ├── about.ejs         # About Us page
│   └── contact.ejs       # Contact page
├── public/               # Static assets
│   ├── css/
│   │   └── style.css     # Main stylesheet
│   └── js/
│       └── script.js     # Client-side JavaScript
└── README.md             # This file
```

## Technologies Used

- **Backend**: Node.js, Express.js
- **Templating**: EJS (Embedded JavaScript)
- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Styling**: Custom CSS with gradients and animations
- **Development**: Nodemon for auto-restart during development

## API Endpoints

- `GET /` - Home page with booking form
- `GET /about` - About Us page
- `GET /contact` - Contact page
- `POST /book-ticket` - Handle ticket booking form submission
- `POST /send-message` - Handle contact form submission

## Features in Detail

### Home Page
- Interactive booking form with validation
- Featured movies grid with placeholder images
- Smooth scrolling and animations
- Responsive design for all screen sizes

### About Us Page
- Company information and mission statement
- Clean, readable layout
- Consistent styling with the rest of the site

### Contact Page
- Contact form with pre-filled sample data
- Form validation and submission handling
- Success/error message feedback

## Customization

### Adding New Movies
Edit the `views/index.ejs` file to add new movie cards in the movies grid section.

### Styling Changes
Modify `public/css/style.css` to change colors, fonts, or layout.

### Adding New Pages
1. Create a new EJS template in the `views/` directory
2. Add a new route in `server.js`
3. Update navigation in `views/layout.ejs` if needed

## Development

To run in development mode with auto-restart:
```bash
npm run dev
```

The server will automatically restart when you make changes to the code.

## Production Deployment

1. Set the `NODE_ENV` environment variable to `production`
2. Use a process manager like PM2:
   ```bash
   npm install -g pm2
   pm2 start server.js --name "movie-booking"
   ```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

For questions or support, please contact: info@movieticketbooking.com