import { prisma } from "../prisma/client.js";

export class ResponsavelRepository {
  async create(data) {
    return prisma.responsavel.create({ data })
  }

  async findByEmail(email) {
    return prisma.responsavel.findUnique({ where: email })
  }
}