const db = require('../config/db');
const bcrypt = require('bcrypt');

exports.createUser = async (req, res) => {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password || !role) {
        return res.status(400).json({ message: 'All fields are required..!' });
    }

    const [existingUser] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (existingUser.length > 0) {
        return res.status(400).json({ message: 'This Email already exists..!' });
    }

    const [roleRow] = await db.query(
        'SELECT id FROM roles WHERE name = ?', 
        [role]
    );

    if (roleRow.length === 0) {
        return res.status(400).json({ message: 'Invalid role. Must be MANAGER, SUPPORT or USER' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    await db.query('INSERT INTO users (name, email, password, role_id) VALUES (?, ?, ?, ?)', [name, email, hashedPassword, roleRow[0].id]);
    res.status(201).json({ message: 'User created successfully' });
}

exports.getUsers = async (req, res) => {
    const [users] = await db.query('SELECT id, name, email, role FROM users JOIN roles ON users.role_id = roles.id');
    res.json(users);
}
