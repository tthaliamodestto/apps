  const express = require('express');
const app = express();
const PORT = 8081;


try {
    

    app.get("/calculadora", (req, res) => {
        
        const { operacao, numUm, numDois } = req.query;
        const num1 = parseInt(numUm);
        const num2 = parseInt(numDois);
        let resultado;
    
    
    
    //if se der erro ou colorar algo que nao é numero
    
        if (isNaN(num1) || isNaN(num2)) {
    
            return res.status(400).send('Erro! devem ser inseridos números válidos para numUm e numDois');
    
        }
    
    
        if (operacao === 'soma') {
            resultado = num1 + num2;
    
    
        } 
        if (operacao === 'multiplicação') {
            resultado = num1 * num2;
    
    
        } 
         if (operacao === 'subtração') {
            resultado = num1 - num2;
    
    
    
        } 
         if (operacao === 'divisao') {
            
             if (n2 === 0) {
    
                return res.status(400).send('Erro: foi é possível fazer a divisão pelo número zero');
    
            }
    
            resultado = n1 / n2;
    
    
        } else {
    
            return res.status(400).send('Erro! Use apenas sinais de adição, subtração, multiplicação ou divisão');
        }
    
    
        res.send(`O total é  ${resultado}`);
    
    
    });

    
} catch (error) {

      console.error("Erro ao processar a conta:", error);
      return res.status(500).send("Erro no servidor");

}    









//servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});