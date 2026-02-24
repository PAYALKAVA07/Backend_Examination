const db = require('../config/db');

exports.createTicket = async (req, res) => {
    const { title, description, priority } = req.body;
    const userId = req.user.id;

    if ((!title || title.length < 5) && (!description || description.length < 10) && !priority) {
        return res.status(400).json({ error: 'Title must be at least 5 characters long, Description must be at least 10 characters long, and Priority must be set.' });
    }

    const validPriorities = ['LOW', 'MEDIUM', 'HIGH'];
    if (priority && !validPriorities.includes(priority.toUpperCase())) {
        return res.status(400).json({ error: 'Invalid priority. Must be LOW, MEDIUM, or HIGH.' });
    }

    await db.query('INSERT INTO tickets (title, description, priority, user_id) VALUES (?, ?, ?, ?)', [title, description, priority.toUpperCase(), userId]);
    res.status(201).json({ message: 'Ticket created successfully' });
}