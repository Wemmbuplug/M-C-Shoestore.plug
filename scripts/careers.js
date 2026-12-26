var menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.addEventListener('click',function() {
    var o=nav.classList.toggle('open');
    menu.setAttribute('aria-expanded',o)
});
document.getElementById('year').textContent=new Date().getFullYear();
var APPLY_TO='careers@yourstore.co.za';
// EDIT to your email address
document.querySelectorAll('.apply').forEach(function(b) {
    b.addEventListener('click',function() {
        document.getElementById('role').value=b.dataset.role;
        document.getElementById('form').scrollIntoView( {
            behavior:'smooth'
        });
        document.getElementById('name').focus( {
            preventScroll:true
        });
    })
});
document.getElementById('form').addEventListener('submit',function(e) {
    e.preventDefault();
    var g=function(i) {
        return document.getElementById(i).value
    }
    ;
    location.href='mailto:'+APPLY_TO+'?subject='+encodeURIComponent('Application: '+g('role')+' - '+g('name'))+'&body='+encodeURIComponent(g('msg')+'\n\n'+g('name'));
});
