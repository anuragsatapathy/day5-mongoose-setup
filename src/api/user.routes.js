
const express = require('express');
const router = express.Router();
const ctrl = require('./user.controller');

router.post('/', ctrl.createUser);      // POST /api/users
router.get('/', ctrl.getUsers);         // GET  /api/users
router.get('/:id', ctrl.getUser);       // GET  /api/users/:id

module.exports = router;
