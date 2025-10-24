const express = require("express");
const app = express();
const PORT = 8082

const fs = require("fs");

app.get("/eventos", (req,res) => {
    try{
        const data = fs.readFileSync("./eventos.json", "utf-8");

        let eventos = JSON.parse(data);

        const {dataInicial, dataFinal} = req.query;

        if (dataInicial) {
            eventos = eventos.filter(evento => evento.dataNascimento >= dataInicial);            
        }

        if (dataFinal) {
           eventos = eventos.filter(evento => evento.dataNascimento <= dataFinal);
        }

        res.status(200).json(eventos);
    }
    catch(error){
        console.error("Erro ao ler o arquivo JSON:", error);
        res.status(500).json({error: "Erro ao Erro interno no servidor ao processar os produtos!"});
    
    }
});

app.listen(PORT, () => {
    console.log(`SERVIDOR RODANDO EM http://localhost:${PORT}`);
});