const app = require("./index");
const rotasResponsavel = require("./routes/Responsavel");

app.use("/", rotasResponsavel)


app.listen(process.env.PORT, () => {
  console.log("Servidor rodando na porta: ", process.env.PORT)
})