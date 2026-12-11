(function(){
// Theme toggle
function getTheme(){return localStorage.getItem('theme')||'dark'}
function setTheme(t){document.documentElement.setAttribute('data-theme',t);localStorage.setItem('theme',t)}
setTheme(getTheme());

// Menu + footer injection
var p=location.pathname.replace(/\/index\.html$/,'/');
var d=p.split('/').filter(function(s){return s.length>0}).length;
var px=d>0?'../'.repeat(d):'';
var items=[
{h:px+'index.html',l:'Головна',m:['/']},
{h:px+'articles/index.html',l:'Статті',m:['/articles','/2026']},
{h:px+'categories/index.html',l:'Категорії',m:['/categories','/category']},
{h:px+'about/index.html',l:'Про сайт',m:['/about']},
{h:px+'contact/index.html',l:'Контакти',m:['/contact']}
];
var cp=location.pathname.replace(/\/index\.html$/,'/');
var mh=items.map(function(i){var a=false;i.m.forEach(function(m){if(cp===m||cp.indexOf(m)===0)a=true});return '<li><a href="'+i.h+'"'+(a?' class="active"':'')+'>'+i.l+'</a></li>'}).join('');
var y=new Date().getFullYear();
var hd='<header class="header"><nav class="nav"><a href="'+px+'index.html" class="logo"><span class="badge">U5K</span>UX5KU<span>.github.io</span></a><ul class="menu" id="m">'+mh+'</ul><button class="theme-toggle" id="tt" title="Змінити тему">🌓</button><button class="toggle" id="t"><span></span><span></span><span></span></button></nav></header>';
var ft='<footer class="footer"><p><strong>UX5KU</strong> — Сайт радіоаматора. Огляди, інструкції, програмне забезпечення.</p><p><a href="'+px+'index.html">Головна</a> · <a href="'+px+'articles/index.html">Статті</a> · <a href="'+px+'categories/index.html">Категорії</a> · <a href="'+px+'about/index.html">Про сайт</a> · <a href="'+px+'contact/index.html">Контакти</a> · <a href="https://github.com/ux5ku">GitHub</a></p><p style="opacity:.6;font-size:.8rem">© 2024-'+y+' UX5KU (Оржів, Рівненська область). Всі матеріали українською мовою.</p></footer>';
function init(){
document.body.insertAdjacentHTML('afterbegin',hd);
document.body.insertAdjacentHTML('beforeend',ft);
var t=document.getElementById('t'),m=document.getElementById('m');
if(t&&m)t.onclick=function(){m.classList.toggle('active')};
var tt=document.getElementById('tt');
if(tt)tt.onclick=function(){var cur=getTheme();setTheme(cur==='dark'?'light':'dark')};
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
