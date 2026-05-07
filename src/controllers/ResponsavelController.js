export class ResponsavelController {
  static async index(req, res) {
    res.status(201).send("Olá mundo! Controller")
  }
}