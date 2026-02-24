const express = require('express');
const router = express.Router();


const authenticationMiddleware = require('../middleware/AuthMiddleware');
const roleDetectionMiddleware = require('../middleware/RoleDetectionMiddleware');

const {createTicket} = require('../controller/TicketController');

router.post('/', authenticationMiddleware, roleDetectionMiddleware('USER','MANAGER'), createTicket);

module.exports = router;