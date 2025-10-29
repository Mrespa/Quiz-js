const { insertGame, getAllSales, getGamesByGenreAndName } = require("../modules/client.modules");
const { get } = require("../routes/quiz-routes");

const addNewGame = async (req, res) => {
    try {
        const game = req.body;
        const resultClient = await insertGame(game)
        res.json({ msg: "Todo ok", data: resultClient.insertId })

    } catch (error) {
        console.log(error)
    }

}

const getSales = async (req, res) => {
    try {
        const sales = await getAllSales();
        res.json({ msg: "Todo ok", data: sales })
    } catch (error) {
        console.log(error)
    }
}
const getGamesByFilter = async (req, res) => {
    try {
        const { genre, name } = req.params;
        const games = await getGamesByGenreAndName(genre, name);
        res.json({ msg: "Todo ok", data: games })
    } catch (error) {
        console.log(error)
    }
}

module.exports = { addNewGame, getSales, getGamesByFilter }