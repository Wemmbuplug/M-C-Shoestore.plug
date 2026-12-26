var menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.addEventListener('click',function() {
    var o=nav.classList.toggle('open');
    menu.setAttribute('aria-expanded',o)
});
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('find').addEventListener('click',function() {
    var v=parseFloat(document.getElementById('len').value),id=document.getElementById('who').value,out=document.getElementById('out');
    document.querySelectorAll('tr.hit').forEach(function(r) {
        r.classList.remove('hit')
    });
    var rows=[].slice.call(document.querySelectorAll('#'+id+' tbody tr'));
    var len=function(r) {
        return parseFloat(r.cells[r.cells.length-1].textContent)
    }
    ;
    if(!v) {
        out.textContent='Please enter your foot length in cm.';
        return
    }
    if(v<len(rows[0])-0.8||v>len(rows[rows.length-1])) {
        out.textContent='That length is outside this chart. Please ask us for help.';
        return
    }
    var r=rows.find(function(r) {
        return len(r)>=v
    });
    r.classList.add('hit');
    out.textContent='Suggested size: '+MC.size(r.cells[0].textContent, {kids: !!r.closest('#kids')})+' / EU '+r.cells[1].textContent;
});
