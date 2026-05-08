import { AlunoRepository } from "../repositories/AlunoRepository.js"

export const criaMatricula = async () => {
  const anoAtual = new Date().getFullYear();
  const alunoRepository = new AlunoRepository();
  const [resultado] = await alunoRepository.ultimaMatricula(anoAtual)
  let ultimaMatricula;
  let numero;

  if (resultado != undefined) {
    ultimaMatricula = resultado.matricula;
    let array = ultimaMatricula.split("/")
    numero = array[0]
  } else {
    numero = 0;
  }

  const proximaMatriculaInteiro = parseInt(numero) + 1;
  const proximaMatricula = String(proximaMatriculaInteiro).padStart(4, "0").concat(`/${anoAtual}`)
  return proximaMatricula;
}