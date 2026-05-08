import { AlunoRepository } from "../repositories/AlunoRepository.js"

export const criaMatricula = async () => {
  const anoAtual = new Date().getFullYear();
  const alunoRepository = new AlunoRepository();
  const [resultado] = await alunoRepository.ultimaMatricula(anoAtual)
  const ultimaMatricula = resultado.matricula
  const [numero, ano] = ultimaMatricula.split("/")

  const proximaMatriculaInteiro = parseInt(numero) + 1;
  const proximaMatricula = String(proximaMatriculaInteiro).padStart(4, "0").concat(`/${anoAtual}`)
  return proximaMatricula;
}