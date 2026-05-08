import { criaMatricula } from "../utils/criarMatricula.js";

export class AlunoService {
  alunoRepository;

  constructor(alunoRepository) {
    this.alunoRepository = alunoRepository
  }

  findAll = async () => {
    const anosDisponiveis = await this.anosDisponiveisMatricula()
    const alunos = await this.alunoRepository.findAll();

    return { anosDisponiveis, alunos }
  }

  findByAno = async (anoMatricula) => {
    const anosDisponiveis = await this.anosDisponiveisMatricula()
    const alunos = await this.alunoRepository.findByAno(Number(anoMatricula));

    return { anosDisponiveis, alunos }
  }

  create = async (data) => {
    const matriculaAtual = await criaMatricula();
    let [_, anoMatricula] = matriculaAtual.split("/");
    anoMatricula = parseInt(anoMatricula)
    const resultado = await this.alunoRepository.create({ ...data, matricula: matriculaAtual, anoMatricula })
    return resultado;
  }

  anosDisponiveisMatricula = async () => {
    const anosDisponiveisObj = await this.alunoRepository.anosDisponiveisMatricula();

    const anosDisponiveis = [];
    anosDisponiveisObj.forEach(e => {
      anosDisponiveis.push(e.anoMatricula)
    });

    return anosDisponiveis;
  }

  deletarAlunoPorId = async (id) => {
    const resultado = await this.alunoRepository.deletarAluno(id);
  }
}