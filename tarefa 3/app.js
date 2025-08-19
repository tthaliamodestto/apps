

const express = require('express');
const app = express();
const PORT = 8081;


app.get('/operacao/:tipo', (req, res) => {

    try {
        
        const {tipo} = req.params;
     
        const { numUm, numDois } = req.query;
    
        if (isNaN(numUm) || isNaN(numDois)) {
            return res.status(400).send('Erro: numUm e numDois devem ser números válidos.');
        }

        const n1 = parseFloat(numUm);
        const n2 = parseFloat(numDois);
        let resultado;
    
        if (tipo == 'soma') {
            resultado = n1 + n2;
        } else if (tipo == 'subtracao') {
            resultado = n1 - n2;
        } else if (tipo == 'multiplicacao') {
            resultado = n1 * n2;
        } else if (tipo == 'divisao') {
            if (n2 === 0) {
                return res.status(400).send('Erro: Divisão por zero.');
            }
            resultado = n1 / n2;
        } else {
            return res.status(400).send('<h2>Erro"! essa operação é inválida.</h2>');
        }
    
        res.send(`Resultado da ${tipo}: ${resultado}`);
    }
    catch (error) {
        console.error('Erro ao processar a operação:', error);
        return res.status(500).send('Erro interno do servidor.');
    }
});

app.listen(PORT, () => {
    console.log(`Servidor está rodando na porta ${PORT}`);
});



