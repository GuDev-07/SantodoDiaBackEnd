const express = require('express');
const SantoModel = require('../src/database/models/SantoModel');
const path = require('path');

const app = express();
app.use(express.json());

// Serve tudo da pasta frontend (HTML, CSS, JS, imagens)
app.use(express.static(path.join(__dirname, '..', '..', 'frontend')));

//ENDPOINT QUE INSERE SANTOS
app.post('/santo', async (req, res) => {
    try{
        const santo = await SantoModel.create(req.body);
        res.status(201).json(santo);
    } catch (error){
        res.status(500).send(error.message);
    }
});

//ENDPOINT QUE LISTA TODOS OS SANTOS
app.get('/santo', async (req, res) => {
    try{
        const santos = await SantoModel.find();
        res.status(200).json(santos);
    } catch{
        res.status(500).send("Erro ao listar os santos");
    }
});

//ATUALIZA DADOS DE UM SANTO
app.put('/santo/:id', async (req, res) => {
  try {
    const santoAtualizado = await SantoModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(santoAtualizado);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

//INSERE VÁRIOS SANTOS
app.post('/santos', async (req, res) => {
  try {
    const santos = await SantoModel.insertMany(req.body);
    res.status(201).json(santos);
  } catch (error) {
    res.status(500).send(error.message);
  }
});

//EXCLUI UM SANTO
app.delete('/santo/:id', async (req, res) => {
  try {
    const santoExcluido = await SantoModel.findByIdAndDelete(req.params.id);
    if (!santoExcluido) {
      res.status(404).send('Santo não encontrado');
    }
      res.status(200).json({
        message: 'Santo excluído com sucesso',
        santo: santoExcluido
      });
  } catch (error) {
    res.status(500).send(error.message);
  }
});

//TRAZ UM SANTO ALEATÓRIO
app.get('/sorteio', async (req, res) => {
  try {
    const total = await SantoModel.countDocuments();
    const randomIndex = Math.floor(Math.random() * total);
    const santo = await SantoModel.findOne().skip(randomIndex);
    res.json(santo);
  } catch (error) { 
    res.status(500).send(error.message);
  }
});

app.listen(3000, () => {
  console.log('Servidor rodando na porta 3000');
});
