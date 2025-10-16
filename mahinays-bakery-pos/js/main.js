// === PRODUCT DATA ===
const products = [
  // BREAD
  { id: 1, name: "Sliced Bread", price: 35, category: "Bread", img: "https://i.pinimg.com/1200x/72/d2/5c/72d25c29de90117dc2c2c722245ef1a4.jpg" },
  { id: 2, name: "Pandesal", price: 2, category: "Bread", img: "https://i.pinimg.com/1200x/77/2f/56/772f5646441f660ad014a864f3193273.jpg" },
  { id: 3, name: "Pandecoco", price: 5, category: "Bread", img: "https://i.pinimg.com/736x/84/69/c5/8469c568ce66c1acd8a4c22689d6384b.jpg" },
  { id: 4, name: "Spanish Bread", price: 5, category: "Bread", img: "https://i.pinimg.com/1200x/7c/b7/6a/7cb76ad58ce5a5b4861c4d789f20be77.jpg" },
  { id: 5, name: "Cheese Bread", price: 5, category: "Bread", img: "https://i.pinimg.com/736x/e8/c6/63/e8c663a2469d7d4f743d52be35ecc81d.jpg" },
  { id: 6, name: "Ensaymada", price: 5, category: "Bread", img: "https://i.pinimg.com/736x/aa/4e/9a/aa4e9a1f2497271e61631787027586e4.jpg" },
  { id: 7, name: "Crescent Roll", price: 5, category: "Bread", img: "https://i.pinimg.com/736x/57/4c/bf/574cbf9d88ddbe47a53789f77a9fb377.jpg" },
  { id: 8, name: "Monay", price: 5, category: "Bread", img: "https://i.pinimg.com/736x/d7/77/70/d777700d4110ee313650a82eaa26053c.jpg" },
  { id: 9, name: "Sugar Donut ", price: 5, category: "Bread", img: "https://i.pinimg.com/736x/58/40/13/584013bde1f7c4f8f1af4303aae82c7b.jpg" },
  { id: 10, name: "Pan de monggo", price: 5, category: "Bread", img: "https://i.pinimg.com/1200x/9b/0b/95/9b0b9562f459ddcf3428b9b287037754.jpg" },
  { id: 11, name: "Hopia", price: 8, category: "Bread", img: "https://i.pinimg.com/736x/8d/5b/a5/8d5ba564c868330caa5add034e1294dc.jpg" },
  { id: 12, name: "ube pandesal", price: 5, category: "Bread", img: "https://i.pinimg.com/1200x/20/c1/8f/20c18faaced892e619db43df2e9c51ad.jpg" },
  { id: 13, name: "star bread", price: 5, category: "Bread", img: "https://i.pinimg.com/1200x/36/24/8c/36248c791d9bbf1193b7f1d55db024d1.jpg" },
  { id: 14, name: "Choco Bread", price: 5, category: "Bread", img: "https://i.pinimg.com/736x/d5/a2/47/d5a247bca45af0a29d8363bbefcd283b.jpg" },
  { id: 15, name: "Binangkal", price: 5, category: "Bread", img: "https://i.pinimg.com/1200x/5d/74/56/5d74567a7d2193ee0792805b96bd6e45.jpg" },

  // CAKE
  { id: 17, name: "Chocolate Cake", price: 120, category: "Cake", img: "https://i.pinimg.com/736x/b5/83/b5/b583b5617a9273163acf032f590095a3.jpg" },
  { id: 18, name: "Banana Cake", price: 100, category: "Cake", img: "https://i.pinimg.com/1200x/98/5f/83/985f83882eb912e632a3cc118d988fcb.jpg" },
  { id: 19, name: "LECHEFLAN CAKE", price: 60, category: "Cake", img: "https://i.pinimg.com/736x/db/cc/eb/dbcceb18d34a9a255778fb6a459c8ecb.jpg" },
  { id: 20, name: "Ube Chiffon Cake", price: 120, category: "Cake", img: "https://i.pinimg.com/736x/6c/e0/82/6ce0828b46598061d49d246525a07723.jpg" },
  { id: 21, name: "Mango Bravo", price: 150, category: "Cake", img: "https://i.pinimg.com/736x/da/91/82/da9182c25be40205c74d5f3c9d906f45.jpg" },
  { id: 23, name: "Chiffon Cake", price: 100, category: "Cake", img: "https://i.pinimg.com/736x/90/d4/9a/90d49ac0d233e6b3ab51eda000ea9c00.jpg" },
  { id: 24, name: "Ube Macapuno Cake", price: 130, category: "Cake", img: "https://i.pinimg.com/1200x/9b/82/12/9b821227456a7646c1570fd36bda49d6.jpg" },

  // COOKIES
  { id: 25, name: "Chocolate Chip Cookie", price: 5, category: "Cookies", img: "https://i.pinimg.com/1200x/63/d7/61/63d7616b2eb85f5a237239f1f87fcc8e.jpg" },
  { id: 26, name: "Oatmeal Cookie", price: 5, category: "Cookies", img: "https://i.pinimg.com/736x/14/97/65/1497658fe4801e4c24b02b0b7f90a361.jpg" },
  { id: 27, name: "wholesome Anzac", price: 5, category: "Cookies", img: "https://i.pinimg.com/736x/03/90/f4/0390f4c47bcbb781281a10707c31cf16.jpg" },
  { id: 28, name: "butter cookie", price: 5, category: "Cookies", img: "https://i.pinimg.com/1200x/82/1f/60/821f6004e82bd9aff69b005827858c11.jpg" },
  { id: 29, name: "Coconut cookie", price: 5, category: "Cookies", img: "https://i.pinimg.com/1200x/60/70/cf/6070cfa3046001334ef3ea74b323be79.jpg" },
  { id: 35, name: "C-cookie", price: 5, category: "Cookies", img: "https://i.pinimg.com/736x/2a/2c/84/2a2c840320939a37a534f1d9a42b3ca2.jpg" },

  // DRINKS
  { id: 30, name: "juice Lemon", price: 20, category: "Drinks", img: "https://ph-test-11.slatic.net/p/7482b89d94aba3db823209a97cf807f5.jpg" },
  { id: 31, name: "Rc Cola", price: 20, category: "Drinks", img: "https://cdn2.arogga.com/eyJidWNrZXQiOiJhcm9nZ2EiLCJrZXkiOiJtZWRpY2luZVwvNThcLzU4MDcxLVJjLUNvbGEtMjUwbWwtMjUwbWwtZHJrcC5wbmciLCJlZGl0cyI6W119" },
  { id: 32, name: "Sprite", price: 20, category: "Drinks", img: "https://i.pinimg.com/1200x/01/f9/7a/01f97a04aba8e28dec9f6cab851f04fb.jpg" },
  { id: 33, name: "Royal 1.5L", price: 65, category: "Drinks", img: "https://tse1.mm.bing.net/th/id/OIP.hkl734z8oUvhU_m3yaTa9QHaHa?pid=Api&P=0&h=220" },
  { id: 34, name: "Coca-Cola", price: 20, category: "Drinks", img: "https://i.pinimg.com/736x/de/4a/28/de4a28b573ca5e95498e8ccd2813e1aa.jpg" },
  { id: 36, name: "Coca-Cola 1.5L", price: 65, category: "Drinks", img: "https://i.pinimg.com/1200x/9a/b9/a7/9ab9a74f3cdd37feaec0ca0fbc16872a.jpg" },
  { id: 37, name: "sprite 1.5L", price: 65, category: "Drinks", img: "https://i.pinimg.com/736x/d0/55/af/d055af6f2f7462b7e6c043b98005e073.jpg" }

];

// === RENDER PRODUCTS ===
const grid = document.getElementById('productsGrid');
function renderProducts(list){
  grid.innerHTML = '';
  list.forEach(p=>{
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <div class="pname">${p.name}</div>
      <div class="price">₱${p.price} each</div>
      <div style="margin-top:auto">
        <div style="display:flex;gap:8px;align-items:center;margin-top:8px">
          <button class="addBtn" data-id="${p.id}">add to order</button>
        </div>
      </div>
    `;
    grid.appendChild(div);
  });
}
renderProducts(products);

// === CART MANAGEMENT ===
function getCart(){ return JSON.parse(localStorage.getItem('order') || '[]'); }
function saveCart(cart){ localStorage.setItem('order', JSON.stringify(cart)); renderOrder(); }
function addToCart(productId, qty=1){
  const p = products.find(x=>x.id==productId); if(!p) return;
  const cart = getCart();
  const row = cart.find(r=>r.id==productId);
  if(row) row.qty += qty;
  else cart.push({id:p.id,name:p.name,price:p.price,qty:qty});
  saveCart(cart);
}

document.addEventListener('click', (e)=>{
  if(e.target.matches('.addBtn')){
    const id = Number(e.target.dataset.id);
    addToCart(id, 1);
  }
});

const orderListEl = document.getElementById('orderList');
function renderOrder(){
  const cart = getCart();
  orderListEl.innerHTML = '';
  if(cart.length===0){
    orderListEl.innerHTML = '<div class="empty">No Order</div>';
  } else {
    cart.forEach(item=>{
      const row = document.createElement('div');
      row.className = 'orderRow';
      row.innerHTML = `<div><div style="font-weight:600">${item.name}</div>
                       <div class="qty">x ${item.qty} • ₱${(item.price*item.qty).toFixed(2)}</div></div>
                       <div>
                         <button class="smallBtn" data-action="remove" data-id="${item.id}">Delete</button>
                       </div>`;
      orderListEl.appendChild(row);
    });
  }
  const total = cart.reduce((s,i)=>s + i.price * i.qty,0);
  document.getElementById('totalAmount').textContent = `₱${total.toFixed(2)}`;
  const received = parseFloat(document.getElementById('amtReceived').value) || 0;
  document.getElementById('changeAmt').textContent = `₱${Math.max(0, (received - total)).toFixed(2)}`;

  // Disable confirm button if invalid
  const confirmBtn = document.getElementById('confirmOrder');
  if (received < total || received <= 0) {
    confirmBtn.disabled = true;
    confirmBtn.style.opacity = 0.6;
    confirmBtn.style.cursor = "not-allowed";
  } else {
    confirmBtn.disabled = false;
    confirmBtn.style.opacity = 1;
    confirmBtn.style.cursor = "pointer";
  }
}
renderOrder();

document.addEventListener('click', (e)=>{
  if(e.target.matches('.smallBtn') && e.target.dataset.action==='remove'){
    const id = Number(e.target.dataset.id);
    let cart = getCart();
    cart = cart.filter(r=>r.id!==id);
    saveCart(cart);
  }
});

document.getElementById('deleteAll').addEventListener('click', ()=>{
  if(confirm('Clear entire order?')) { localStorage.removeItem('order'); renderOrder(); }
});

document.getElementById('editOrder').addEventListener('click', ()=>{
  window.location.href = 'edit.html';
});

document.getElementById('confirmOrder').addEventListener('click', ()=>{
  const cart = getCart();
  if(cart.length===0){ alert('No items in order'); return; }

  const total = cart.reduce((s,i)=>s + i.price * i.qty,0);
  const received = parseFloat(document.getElementById('amtReceived').value) || 0;

  if(received <= 0) {
    alert('Please enter the amount received before confirming the order.');
    return;
  }
  if(received < total) {
    alert('Amount received is not enough to cover the total payment.');
    return;
  }

  localStorage.setItem('lastReceived', received);
  window.location.href = 'receipt.html';
});

document.getElementById('amtReceived').addEventListener('input', renderOrder);
document.getElementById('logout').addEventListener('click', ()=>{
  localStorage.removeItem('order'); window.location.href='login.html';
});

// === SEARCH FUNCTION ===
document.getElementById('productSearch').addEventListener('input', (e)=>{
  const q = e.target.value.trim().toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(q));
  renderProducts(filtered);
});

// === CATEGORY FILTER ===
const categoryButtons = document.querySelectorAll('.cat');
categoryButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    categoryButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const category = btn.firstChild.textContent.trim();
    if (category === 'All') renderProducts(products);
    else renderProducts(products.filter(p => p.category === category));
  });
});
