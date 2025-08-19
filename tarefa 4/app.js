const express = require('express');
const app = express();
const PORT = 8081;

app.get("/ano/:ano", (req, res) => {
{
    try {

        const ano = ParseInt (req.params.ano);
       
          if (isNaN(ano)) {

        return res.status(400).send('Erro!O ano deve ser um número válido.');

       const anoBissexto = (ano % 4 === 0 && ano % 100 !== 0) || (ano % 400 === 0);


        if (isBissexto) {

        res.send(`O ano ${ano} é bissexto`);

    } else {

        res.send(`O ano ${ano} não é bissexto`);

    }

}

    } catch (error) {

        console.error("Erro ao processar a operação:", error);
        return res.status(500).send("Erro interno do servidor");

    }
}

});


app.listen(PORT, () => {

    console.log(`O servidor está rodando em http://localhost:${PORT}`);

});




