export class AlunoService {
  alunoRepository;

  constructor(alunoRepository) {
    this.alunoRepository = alunoRepository
  }

  findAll = async (anoMatricula) => {
    if (anoMatricula == 'all') {
      return await this.alunoRepository.findAll();
    }
    const anosDisponiveis = await this.anosDisponiveisMatricula()
    const alunos = await this.alunoRepository.findByAno(anoMatricula);

    return { anosDisponiveis, alunos }
  }

  create = async (data) => {
    const resultado = await this.alunoRepository.create(data)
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
}