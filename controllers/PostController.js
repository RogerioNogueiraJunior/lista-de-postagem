const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

//rota para a lista de posts
router.get('/', function(req, res){
    Post.findAll().then(function(posts){
         posts = posts.map(post => post.toJSON());
         res.render('home', {postagens: posts});
    })
});

// Rota para o formulario de cadastro

router.get('/cad', function(req, res){
    res.render('formulario');
});

// Rota para adicionar novo post
router.post('/add', function(req, res){
    Post.create({
        titulo: req.body.titulo,
        conteudo: req.body.conteudo
    }).then(() => res.redirect('/postagens'))
    .catch((err) => res.send("Houve um erro: " + err));
});

// Rota para deletar um post
router.get('/deletar/:id', function(req, res){
    Post.destroy({where: {'id': req.params.id}})
    .then(() => res.redirect('/postagens'))
    .catch((err) => res.send("essa postagem não existe" + err))
});

//Rota para exibir o formulario de edição
router.get('/alterar/:id', function(req, res){
    Post.findAll({where: {'id': req.params.id}}).then((posts) => {
        posts = posts.map(post => post.toJSON());
        res.render('alterar', {postagens: posts});
    });
});

// Rota para atualizar o post
router.post('/update/:id', function(req, res){
    Post.update(
    {
        titulo: req.body.titulo,
        conteudo: req.body.conteudo
    }, 
    {
        where: {'id': req.body.id}
    })
    .then(() => res.redirect('/postagens'))
    .catch((err) => res.send("Erro ao atualizar a postagem" + err));
});

module.exports = router;
