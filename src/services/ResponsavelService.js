export class ResponsavelService {
  responsavelRepository;

  constructor(responsavelRepository) {
    this.responsavelRepository = responsavelRepository
  }

  create = async (data) => {
    const result = await this.responsavelRepository.create(data);
    return result;
  }

  findByEmail = async (email) => {
    const result = await this.responsavelRepository.findByEmail(email);
    return result;
  }

  findAll = async () => {
    const resultado = await this.responsavelRepository.findAll();
    return resultado;
  }

  findById = async (id) => {
    const resultado = await this.responsavelRepository.findById(id);
    return resultado;
  }
}