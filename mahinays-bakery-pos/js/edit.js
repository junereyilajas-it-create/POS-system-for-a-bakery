// edit.js
function getCart(){ return JSON.parse(localStorage.getItem('order') || '[]'); }
function saveCart(cart){ localStorage.setItem('order', JSON.stringify(cart)); renderList(); }

function renderList(){
  const list = document.getElementById('list');
  const cart = getCart();
  if(cart.length===0){ list.innerHTML = '<div style="text-align:center;color:#888;padding:30px">No items</div>'; return; }
  list.innerHTML = '';
  cart.forEach(item=>{
    const r = document.createElement('div');
    r.className = 'row';
    r.innerHTML = `
      <div style="width:55%"><strong>${item.name}</strong><div style="color:#666;font-size:13px">₱${item.price} each</div></div>
      <div style="display:flex;gap:12px;align-items:center">
        <div class="qtyCtrl">
          <button class="btn-circle dec" data-id="${item.id}">-</button>
          <div style="min-width:26px;text-align:center">${item.qty}</div>
          <button class="btn-circle inc" data-id="${item.id}">+</button>
        </div>
        <div style="font-weight:700">₱${(item.price * item.qty).toFixed(2)}</div>
        <button class="del" data-id="${item.id}">x</button>
      </div>
    `;
    list.appendChild(r);
  });
}

document.addEventListener('click', (e)=>{
  if(e.target.matches('.inc')){
    const id = Number(e.target.dataset.id);
    const cart = getCart();
    const item = cart.find(i=>i.id===id);
    if(item){ item.qty += 1; saveCart(cart); }
  } else if(e.target.matches('.dec')){
    const id = Number(e.target.dataset.id);
    const cart = getCart();
    const item = cart.find(i=>i.id===id);
    if(item){
      item.qty = Math.max(1, item.qty - 1);
      saveCart(cart);
    }
  } else if(e.target.matches('.del')){
    if(!confirm('Remove item?')) return;
    const id = Number(e.target.dataset.id);
    let cart = getCart();
    cart = cart.filter(i=>i.id!==id);
    saveCart(cart);
  }
});

document.getElementById('backBtn').addEventListener('click', ()=>{ window.location.href='main.html'; });
document.getElementById('confirmBtn').addEventListener('click', ()=>{
  const cart = getCart();
  if(cart.length===0){ alert('No items'); return; }
  localStorage.setItem('lastReceived', localStorage.getItem('lastReceived') || '0');
  window.location.href = 'main.html';
});

renderList();