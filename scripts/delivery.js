var menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.addEventListener('click',function() {
    var o=nav.classList.toggle('open');
    menu.setAttribute('aria-expanded',o)
});
document.getElementById('year').textContent=new Date().getFullYear();
// EDIT THESE to match the fees shown in the table above
var FEES= {
    main:99,out:150,collect:0
},FREE_FROM=800;
document.getElementById('calc').addEventListener('click',function() {
    var t=parseFloat(document.getElementById('total').value),m=document.getElementById('method').value,out=document.getElementById('out');
    if(isNaN(t)||t<0) {
        out.textContent='Please enter your order total.';
        return
    }
    var fee=t>=FREE_FROM?0:FEES[m];
    out.textContent='Delivery: '+(fee?'R'+fee:'Free')+' | Total: R'+(t+fee).toFixed(2);
});
