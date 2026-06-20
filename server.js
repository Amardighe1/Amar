const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse JSON bodies
app.use(express.json());
// Middleware to parse URL-encoded bodies
app.use(express.urlencoded({ extended: true }));

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to handle contact form submissions
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
        return res.status(400).json({ error: 'All fields are required.' });
    }

    const newMessage = {
        name,
        email,
        message,
        timestamp: new Date().toISOString()
    };

    console.log('New message received:', newMessage);

    const messagesFilePath = path.join(__dirname, 'messages.json');

    // Read existing messages, append the new one, and write back
    fs.readFile(messagesFilePath, 'utf8', (err, data) => {
        let messages = [];
        if (!err && data) {
            try {
                messages = JSON.parse(data);
            } catch (e) {
                console.error('Error parsing messages.json', e);
            }
        }

        messages.push(newMessage);

        fs.writeFile(messagesFilePath, JSON.stringify(messages, null, 2), (writeErr) => {
            if (writeErr) {
                console.error('Error saving message:', writeErr);
                return res.status(500).json({ error: 'Failed to save message.' });
            }
            res.status(200).json({ success: true, message: 'Message sent successfully!' });
        });
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
