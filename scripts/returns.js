var menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.addEventListener('click',function() {
    var o=nav.classList.toggle('open');
    menu.setAttribute('aria-expanded',o)
});
document.getElementById('year').textContent=new Date().getFullYear();
var STORE_DAYS=14;
// EDIT to match your in-store exchange period
document.getElementById('check').addEventListener('click',function() {
    var v=document.getElementById('date').value,out=document.getElementById('out');
    if(!v) {
        out.textContent='Please choose the date.';
        return
    }
    var p=v.split('-'),d=new Date(p[0],p[1]-1,p[2]),n=new Date(),today=new Date(n.getFullYear(),n.getMonth(),n.getDate());
    if(d>today) {
        out.textContent='That date is in the future.';
        return
    }
    var fault=document.getElementById('why').value==='fault',online=document.getElementById('where').value==='online',inside;
    if(fault) {
        var end=new Date(d);
        end.setMonth(end.getMonth()+6);
        inside=today<=end
    }
    else {
        inside=Math.round((today-d)/864e5)<=(online?7:STORE_DAYS)
    }
    out.textContent=inside?(fault?'You are within the 6 month period. Contact us to arrange a repair, replacement or refund.':(online?'You are within the 7 day cancellation period.':'You are within the exchange period, if the shoes are unworn.')):'The usual period appears to have passed. Contact us and we will look at your case.';
});
