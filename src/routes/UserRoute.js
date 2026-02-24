const express = require('express');
const router = express.Router();

const authenticationMiddleware = require('../middleware/AuthMiddleware');
const roleDetectionMiddleware = require('../middleware/RoleDetectionMiddleware');

const {createUser, getUsers} = require('../controller/UserController');

router.post('/', authenticationMiddleware, roleDetectionMiddleware('MANAGER'), createUser);
router.get('/', authenticationMiddleware, roleDetectionMiddleware('MANAGER'), getUsers);

module.exports = router;