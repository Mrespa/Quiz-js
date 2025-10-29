const pool = require("../config/config.js")

const insertGame = async (game) => {
    const { title, genre, price, fk_sale } = game
    const insert = "INSERT INTO games (title,genre,price) values(?,?,?)";
    const [result] = await pool.query(insert, [title, genre, price])
    console.log(result)
    return result
}

const getAllSales = async () => {
    const query = "SELECT g.title, s.quantity, s.total_price FROM sales s JOIN games g ON s.fk_game = g.id";
    const [result] = await pool.query(query);
    return result;
}

const getGamesByGenreAndName = async (genre, name) => {
    const query = "SELECT * FROM games WHERE genre = ? AND title LIKE ?";
    const [result] = await pool.query(query, [genre, `%${name}%`]);
    return result;
}

module.exports = { insertGame, getAllSales, getGamesByGenreAndName }