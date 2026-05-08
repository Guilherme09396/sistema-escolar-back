import { prisma } from "../prisma/client.js";

export class ResponsavelRepository {
  async create(data) {
    return await prisma.responsavel.create({ data })
  }

  async findByEmail(email) {
    return await prisma.responsavel.findUnique({ where: { email } })
  }

  async findAll() {
    return await prisma.responsavel.findMany();
  }

  async findById(id) {
    const resultado = await prisma.responsavel.findUnique({
      where: { id },
      include: { alunos: true }
    })

    return resultado
  }
}