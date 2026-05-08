import { alunoSchema } from "../schemas/alunoSchema.js";
import { responsavelSchema } from "../schemas/responsavelSchema.js";
import { criaMatricula } from "../utils/criarMatricula.js";
export class AlunoController {
  alunoService;

  constructor(alunoService) {
    this.alunoService = alunoService
  }

  index = async (req, res) => {
    criaMatricula()
    let { anoMatricula } = req.query;
    if (anoMatricula !== "all") {
      anoMatricula = parseInt(anoMatricula)
    }

    const { anosDisponiveis, alunos } = await this.alunoService.findAll(anoMatricula)
    return res.status(200).json({ anosDisponiveis, alunos })
  }

  create = async (req, res) => {
    const { nome, dataNascimento, responsavelId } = req.body;

    const validation = alunoSchema.safeParse(req.body)

    if (!validation.success) {
      return res.status(400).json({
        errors: validation.error.flatten().fieldErrors
      })
    }

    const aluno = await this.alunoService.create({ nome, dataNascimento, responsavelId })
    return res.status(201).json({ aluno })
  }
}