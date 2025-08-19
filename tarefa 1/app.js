
const express = require('express');
const app = express();
const PORT = 8081;

try {
    


    //soma
    app.get("/soma/:numUm/:numDois" , (req, res) => {
       
        const { numUm } = parseInt(req.params.numUm);
        const {numDois} = parseInt(req.params.numDois);
        const {resultado} = numUm + numDois;
    
        res.send(`O total da soma é ${resultado}`);
    
    });
    
    
    
    
    //subtração
    app.get('/subtracao/:numUm/:numDois', (req, res) => {
    
        const numUm = parseInt(req.params.numUm);
        const numDois = parseInt(req.params.numDois);
        const resultado = numUm - numDois;
    
        res.send(`O total da subtração é ${resultado}`);
    });
    
    
    
    
    
    //multiplicação
    app.get('/multiplicacao/:numUm/:numDois', (req, res) => {
    
        const numUm = parseInt(req.params.numUm);
        const numDois = parseInt(req.params.numDois);
        const resultado = numUm * numDois;
    
        res.send(`o total da multiplicação é ${resultado}`);
    });
    
    
    
    
    //divisão
    app.get('/divisao/:numUm/:numDois', (req, res) => {
    
        const numUm = parseInt(req.params.numUm);
        const numDois = parseInt(req.params.numDois);
    
       
    
        if (numDois === 0) {
            return res.status(400).send('Não é possívelazer a divisão pelo número zero');
        }
    
    
        const resultado = numUm / numDois;
        res.send(`O total da divisão é ${resultado}`);

    });
    
    
    
    
} catch (error) {
    
     console.error("Erro ao processar a conta:", error);
     return res.status(500).send("Erro no servidor");
    
}




 //servidor
 app.listen(PORT, () => {
  console.log(`O servidor está rodando na porta ${PORT}`);
});
