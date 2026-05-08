const app = require("./index");
const rotasResponsavel = require("./routes/Responsavel");
const rotasAluno = require("./routes/Aluno");
const cors = require("cors");

app.use(cors())

app.use("/responsaveis", rotasResponsavel)
app.use("/alunos", rotasAluno)

app.listen(process.env.PORT, () => {
  console.log("Servidor rodando na porta: ", process.env.PORT)
})