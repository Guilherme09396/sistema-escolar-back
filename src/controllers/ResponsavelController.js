import { responsavelSchema } from "../schemas/responsavelSchema.js";
export class ResponsavelController {
  responsavelService;

  constructor(responsavelService) {
    this.responsavelService = responsavelService
  }

  create = async (req, res) => {
    try {
      const { nome, email, telefone } = req.body;
      const data = { nome, email, telefone }
      const validation = responsavelSchema.safeParse(req.body)

      if (!validation.success) {
        return res.status(400).json({
          errors: validation.error.flatten().fieldErrors
        })
      }

      const existeEmail = await this.responsavelService.findByEmail(email.toLowerCase())
      if (existeEmail) {
        return res.status(400).json({ error: "E-mail já cadastrado" })
      }


      const resultado = await this.responsavelService.create({ nome, email, telefone })
      return res.status(201).json(resultado)
    } catch (error) {
      return res.status(400).json({ error })
    }
  }

  findAll = async (req, res) => {
    const responsaveis = await this.responsavelService.findAll();
    return res.status(200).json({ responsaveis })
  }

  findById = async (req, res) => {
    const { id } = req.params;

    try {
      const responsavel = await this.responsavelService.findById(id);
      return res.status(200).json({ responsavel })
    } catch (error) {
      return res.json({ error })
    }
  }
}