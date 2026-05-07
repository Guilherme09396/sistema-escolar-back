const { ResponsavelController } = require("../controllers/ResponsavelController");

const router = require("express").Router();

router.get("/", ResponsavelController.index)

module.exports = router;