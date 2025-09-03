const express = require('express');
const app = express();
const handlebars = require('express-handlebars');
const bodyParser = require('body-parser');
const rota_post = require('./controllers/PostController');

//Configuração do Handlebars
app.engine('handlebars', handlebars.engine({defaultLayout: 'main'}));
app.set('view engine', 'handlebars');

//Configuração do Body Parser
app.use(bodyParser.urlencoded({extended: false}));
app.use(bodyParser.json());

//Usando as rotas
app.use('/postagens', rota_post);

//iniciando o servidor
app.listen(8081, function(){
    console.log("Servidor rodando na url http://localhost:8081");
}); 