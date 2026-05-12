const express=require('express');
const app=express();
const path=require('path');
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(express.static('public'));
app.set('view engine','ejs');

app.get('/',function(req,res){
  res.render('home');
})
app.get('/login',function(req,res){
  res.render('login');
})
app.get('/signup',function(re,res){
  res.render('signup');
})
app.post('/submit',function(req,res){
  console.log(req.body);
  res.redirect('/dashboard');
})
app.get('/dashboard',function(req,res){
  res.render('dashboard');
})
module.exports=app;

