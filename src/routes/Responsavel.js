const { ResponsavelController } = require("../controllers/ResponsavelController");
const { ResponsavelRepository } = require("../repositories/ResponsavelRepository");
const { ResponsavelService } = require("../services/ResponsavelService");

const router = require("express").Router();
const responsavelRepository = new ResponsavelRepository();
const responsavelService = new ResponsavelService(responsavelRepository);
const responsavelController = new ResponsavelController(responsavelService);

router.get("/", responsavelController.findAll)
router.post("/criar", responsavelController.create)
router.get("/:id", responsavelController.findById)

module.exports = router;