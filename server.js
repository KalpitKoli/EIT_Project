const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Routes
app.get('/', (req, res) => {
    res.render('index', { 
        title: 'Welcome to Movie Ticket Booking',
        currentPage: 'home'
    });
});

app.get('/about', (req, res) => {
    res.render('about', { 
        title: 'About Us',
        currentPage: 'about'
    });
});

app.get('/contact', (req, res) => {
    res.render('contact', { 
        title: 'Contact Us',
        currentPage: 'contact'
    });
});

// Handle form submissions
app.post('/book-ticket', (req, res) => {
    const { name, seats } = req.body;
    console.log('Ticket booking request:', { name, seats });
    res.json({ 
        success: true, 
        message: 'Ticket booking request received!' 
    });
});

app.post('/send-message', (req, res) => {
    const { name, email, message } = req.body;
    console.log('Contact form submission:', { name, email, message });
    res.json({ 
        success: true, 
        message: 'Message sent successfully!' 
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});