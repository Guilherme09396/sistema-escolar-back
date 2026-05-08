import { alunoSchema } from "../schemas/alunoSchema.js";
import { responsavelSchema } from "../schemas/responsavelSchema.js";
import { criaMatricula } from "../utils/criarMatricula.js";
export class AlunoController {
  alunoService;

  constructor(alunoService) {
    this.alunoService = alunoService
  }

  index = async (req, res) => {
    const { anosDisponiveis, alunos } = await this.alunoService.findAll()
    return res.status(200).json({ anosDisponiveis, alunos })
  }

  buscaPorAno = async (req, res) => {
    let { anoMatricula } = req.query;

    const { anosDisponiveis, alunos } = await this.alunoService.findByAno(anoMatricula)
    return res.status(200).json({ anosDisponiveis, alunos })
  }

  criar = async (req, res) => {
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

  deletar = async (req, res) => {
    const { id } = req.params;

    try {
      const resultado = await this.alunoService.deletarAlunoPorId(id);
      return res.status(200).json({ resultado })
    } catch (error) {
      return res.status(400).json({ error })
    }
  }
}