const express = require('express');
const exphbs = require('express-handlebars');
const bodyParser = require('body-parser');
const app = express();
const PORT = 3000;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());

app.engine('handlebars', exphbs.engine({ defaultLayout: false }));
app.set('view engine', 'handlebars');
app.set('views', './views');

app.use(express.static('public'));

let pessoas = [];
let id = 1;

app.get('/', (req, res) => {
  res.render('home');
});

app.get('/pessoas', (req, res) => {
  res.render('listarPessoas', { pessoas });
});

app.get('/pessoas/cadastrar', (req, res) => {
  res.render('cadastrarPessoa');
});

app.post('/pessoas', (req, res) => {
  const { nome, idade } = req.body;
  pessoas.push({ id: id++, nome, idade });
  res.redirect('/pessoas');
});

app.get('/pessoas/:id', (req, res) => {
  const pessoa = pessoas.find(p => p.id == req.params.id);
  if (!pessoa) return res.send('Pessoa não encontrada.');
  res.render('detalharPessoa', { pessoa });
});

app.get('/pessoas/editar/:id', (req, res) => {
  const pessoa = pessoas.find(p => p.id == req.params.id);
  if (!pessoa) return res.send('Pessoa não encontrada.');
  res.render('editarPessoa', { pessoa });
});

app.post('/pessoas/editar/:id', (req, res) => {
  const pessoa = pessoas.find(p => p.id == req.params.id);
  pessoa.nome = req.body.nome;
  pessoa.idade = req.body.idade;
  res.redirect('/pessoas');
});

app.get('/pessoas/excluir/:id', (req, res) => {
  pessoas = pessoas.filter(p => p.id != req.params.id);
  res.redirect('/pessoas');
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
