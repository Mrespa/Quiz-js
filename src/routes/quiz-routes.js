const router = require("express").Router()

router.use("/", require("./quiz.routes/client.routes"))

module.exports = router;