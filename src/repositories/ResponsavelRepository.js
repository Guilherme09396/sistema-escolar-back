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
}