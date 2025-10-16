// receipt.js
function getCart(){ return JSON.parse(localStorage.getItem('order') || '[]'); }
const cart = getCart();
const itemList = document.getElementById('itemList');

if(cart.length===0){
  itemList.innerHTML = '<div style="color:#777;padding:40px;text-align:center">No transaction to display.</div>';
} else {
  cart.forEach(it=>{
    const row = document.createElement('div');
    row.className = 'row';
    row.innerHTML = `<div>${it.name} x${it.qty}</div><div>₱${(it.price * it.qty).toFixed(2)}</div>`;
    itemList.appendChild(row);
  });
}

const total = cart.reduce((s,i)=>s + i.price * i.qty, 0);
const received = parseFloat(localStorage.getItem('lastReceived') || '0') || 0;
const change = Math.max(0, received - total);

document.getElementById('total').textContent = `₱${total.toFixed(2)}`;
document.getElementById('received').textContent = `₱${received.toFixed(2)}`;
document.getElementById('change').textContent = `₱${change.toFixed(2)}`;

document.getElementById('newOrder').addEventListener('click', ()=>{
  localStorage.removeItem('order');
  localStorage.removeItem('lastReceived');
  window.location.href = 'main.html';
});