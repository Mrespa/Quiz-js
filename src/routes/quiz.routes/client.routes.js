const { addNewGame, getSales, getGamesByFilter } = require("../../controllers/client.controller");

const router = require("express").Router()

// Endpoints
router.post("/gameregister", addNewGame)
router.get("/sales", getSales)
router.get("/games/:genre/:name", getGamesByFilter)

module.exports = router;


/* 2.- Crear un endpoint que permita mostrar todas las ventas con :  título del juego, la cantidad y el precio total de cada venta.
3.- Crea un endpoint que muestra todos los juegos filtrados por el genero y un nombre dado, estos valores deben ser un valores variable */