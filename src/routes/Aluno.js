const { AlunoController } = require("../controllers/AlunoController");
const { AlunoRepository } = require("../repositories/AlunoRepository");
const { AlunoService } = require("../services/AlunoService");

const router = require("express").Router();
const alunoRepository = new AlunoRepository();
const alunoService = new AlunoService(alunoRepository);
const alunoController = new AlunoController(alunoService);

router.get("/", alunoController.index)
router.post("/", alunoController.create)

module.exports = router;