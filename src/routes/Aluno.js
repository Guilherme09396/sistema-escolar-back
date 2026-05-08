const { AlunoController } = require("../controllers/AlunoController");
const { AlunoRepository } = require("../repositories/AlunoRepository");
const { AlunoService } = require("../services/AlunoService");

const router = require("express").Router();
const alunoRepository = new AlunoRepository();
const alunoService = new AlunoService(alunoRepository);
const alunoController = new AlunoController(alunoService);

router.get("/", alunoController.index)
router.get("/ano", alunoController.buscaPorAno)
router.post("/criar", alunoController.criar)
router.delete("/deletar/:id", alunoController.deletar)

module.exports = router;