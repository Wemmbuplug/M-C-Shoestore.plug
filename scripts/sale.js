var menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.addEventListener('click',function() {
    var o=nav.classList.toggle('open');
    menu.setAttribute('aria-expanded',o)
});
document.getElementById('year').textContent=new Date().getFullYear();
var grid=document.getElementById('grid'),items=[].slice.call(grid.children);
function update() {
    var t=document.getElementById('type').value,w=document.getElementById('who'),s=document.getElementById('sort').value,n=0;
    items.slice().sort(function(a,b) {
        if(s==='low')return a.dataset.price-b.dataset.price;
        if(s==='high')return b.dataset.price-a.dataset.price;
        if(s==='off')return b.dataset.off-a.dataset.off;
        return a.dataset.order-b.dataset.order;
    }).forEach(function(c) {
        var show=(!t||c.dataset.type===t)&&(!w||!w.value||c.dataset.who===w.value);
        c.hidden=!show;
        if(show)n++;
        grid.appendChild(c);
    });
    document.getElementById('count').textContent=n+(n===1?' style':' styles');
}
document.querySelectorAll('.tools select').forEach(function(e) {
    e.addEventListener('change',update)
});
items.forEach(function(c) {
    c.querySelector('.ask').addEventListener('click',function() {
        var sel=c.querySelector('select');
        if(!sel.value) {
            sel.focus();
            sel.setCustomValidity('Please choose a size');
            sel.reportValidity();
            return
        }
        var bag=[];
        try {
            bag=JSON.parse(localStorage.getItem('bag'))||[]
        }
        catch(e) {
        }
        bag.push( {
            id:(c.dataset.who+' '+c.dataset.name).toLowerCase().replace(/[^a-z0-9_]+/g,'-'),size:sel.value,qty:1
        });
        localStorage.setItem('bag',JSON.stringify(bag));
        c.querySelector('.ask').textContent='Added to bag';
    });
    c.querySelector('select').addEventListener('change',function() {
        this.setCustomValidity('')
    })
});
update();
var SALE_END='';
// EDIT, for example '2027-01-31', to show a countdown
if(SALE_END) {
    var left=Math.ceil((new Date(SALE_END+'T23:59:59+02:00')-new Date())/864e5);
    document.getElementById('timer').textContent=left>0?left+(left===1?' day':' days')+' left':'This sale has ended';
}
