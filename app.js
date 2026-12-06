(function(){
var h=document.querySelector('.helix');
for(var i=0;i<24;i++){var s=document.createElement('span');s.className='rung';s.style.animationDelay=(i*-0.25)+'s';h.appendChild(s)}
var comp={A:'T',T:'A',G:'C',C:'G'},inp=document.getElementById('seq');
function upd(){
var c=inp.value.toUpperCase().replace(/[^ATGC]/g,''),n=c.length,g=0,i;
for(i=0;i<n;i++)if(c[i]==='G'||c[i]==='C')g++;
document.getElementById('len').textContent=n+' בסיסים';
document.getElementById('gc').textContent=(n?Math.round(g/n*100):0)+' אחוז';
document.getElementById('rc').textContent=n?c.split('').reverse().map(function(x){return comp[x]}).join(''):'אין רצף';
var st=document.getElementById('strip');st.textContent='';
c.slice(0,40).split('').forEach(function(x){var e=document.createElement('span');e.className='b'+(x==='G'||x==='C'?' g':'');e.textContent=x;st.appendChild(e)});
}
inp.addEventListener('input',upd);upd();
})();
