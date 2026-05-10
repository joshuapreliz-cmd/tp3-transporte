const express = require("express");

const router = express.Router();

const {
    obtenerViajes
} = require("../controllers/viajesController");

router.get("/", obtenerViajes);

module.exports = router;