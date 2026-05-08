import { prisma } from "../prisma/client.js";

export class AlunoRepository {
  async create(data) {
    return await prisma.aluno.create({ data })
  }

  async findByEmail(email) {
    return await prisma.responsavel.findUnique({ where: { email } })
  }

  async findAll() {
    return await prisma.aluno.findMany({
      include: {
        responsavel: true
      },
      orderBy: [{ anoMatricula: "desc" }, { matricula: "desc" }]
    });
  }

  async findByAno(anoMatricula) {
    return await prisma.aluno.findMany({
      where: { anoMatricula },
      include: {
        responsavel: true
      }
    });
  }

  async ultimaMatricula(ano) {
    return await prisma.$queryRaw`SELECT matricula FROM aluno WHERE anoMatricula = ${ano} ORDER BY matricula DESC LIMIT 1`
  }


  async anosDisponiveisMatricula() {
    return await prisma.$queryRaw`SELECT anoMatricula FROM aluno GROUP BY anoMatricula`
  }

  async deletarAluno(id) {
    return await prisma.aluno.delete({
      where: { id }
    })
  }
}