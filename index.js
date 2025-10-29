const express = require("express")
const cors = require("cors")
const dotenv = require("dotenv")

dotenv.config()
const router = require("./src/routes/quiz-routes.js")

const server = express()
server.use(cors())
server.use(express.json())
server.use("/quiz", router)

server.listen(process.env.PORT, () => {
    console.log(`Server is running on http://localhost:${process.env.PORT}`)
})
