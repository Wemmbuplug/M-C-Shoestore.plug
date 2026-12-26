var menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.addEventListener('click',function() {
    var o=nav.classList.toggle('open');
    menu.setAttribute('aria-expanded',o)
});
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('q').addEventListener('input',function() {
    var q=this.value.trim().toLowerCase(),n=0;
    document.querySelectorAll('.store').forEach(function(s) {
        var m=s.textContent.toLowerCase().indexOf(q)>-1;
        s.hidden=!m;
        if(m)n++
    });
    document.getElementById('none').hidden=n>0;
});
