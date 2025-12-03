// ------- your existing DOM variables (keep as-is) -------
let view = document.getElementById('view');
let noview = document.getElementById('non-view');
let veview = document.getElementById('veg-view');
let bb = document.getElementById('bb');
let no = document.getElementById('no');
let ve = document.getElementById('ve');
let newb = document.getElementById('newb');
let nonb = document.getElementById('nonb');
let vegb = document.getElementById('vegb');
let newg = document.getElementById('new-g');
let nong = document.getElementById('non-g');
let vegg = document.getElementById('veg-g');
let subs = document.getElementById('subs');
let bbo = document.getElementById('bbo');
let inp = document.getElementById('inp');
let subbn = document.getElementById('rroi')

bbo.addEventListener('click', function () {
  alert('Welcome,Kindly Check Our Dishes');
});

newb.addEventListener('click', function () {
  newg.style.display = 'block';
  nong.style.display = 'none';
  vegg.style.display = 'none';
});
nonb.addEventListener('click', function () {
  nong.style.display = 'block';
  vegg.style.display = 'none';
  newg.style.display = 'none';
});
vegb.addEventListener('click', function () {
  vegg.style.display = 'block';
  nong.style.display = 'none';
  newg.style.display = 'none';
});
bb.addEventListener('click', function () {
  view.style.display = 'block';
  bb.style.display = 'none';
});
no.addEventListener('click', function () {
  noview.style.display = 'block';
  no.style.display = 'none';
});
ve.addEventListener('click', function () {
  veview.style.display = 'block';
  ve.style.display = 'none';
});

subbn.addEventListener('click',function(){
  if(inp.value === ''){
    alert('Please Give MailId')
  }
  else{
    alert('Your Email Added.')
    inp.value =''
  }
})



//subs.addEventListener('click', function () {
//   if(subs.textContent == 'Subscribe'){
//   alert('Thankyou For Subscription!..');
//   subs.textContent = 'SUBSCRIBED';
//   subs.style.backgroundColor = 'orangered';
//   subs.style.color = 'white';
//   subs.style.transitionDuration = '0.8s';
//   inp.value = '';
//   }
//   else if(subs.textContent === 'Subscribed'){
//     subs.textContent = 'Subscribe'
//     subs.style.backgroundColor = 'black';
//     subs.style.color = 'white';
//     alert('You removed subscription');

//   }
// });




subs.addEventListener('click', function () {
  const isSubscribed = subs.dataset.subscribed === 'true';

  if (!isSubscribed) {
    // subscribe
    alert('Thank you for subscription!');
    subs.dataset.subscribed = 'true';
    subs.textContent = 'Subscribed';
    subs.style.backgroundColor = 'orangered';
    subs.style.color = 'white';
    subs.style.transitionDuration = '0.8s';
    
  } else {
    // unsubscribe
    subs.dataset.subscribed = 'false';
    subs.textContent = 'Subscribe';
    subs.style.backgroundColor = 'black';
    subs.style.color = 'white';
    alert('You removed subscription');
  }
});
// Cart data
let cart = [];
let total = 0;

// Add / toggle logic: now supports qty increments
function add(btn, name, price, img) {
  // find item by unique key (name + price). If you have IDs, use them.
  let item = cart.find(i => i.name === name && i.price === price);

  if (!item) {
    // create new item with qty=1 and store reference to the product button
    item = { name, price, img, qty: 1, btnRef: btn };
    cart.push(item);
  } else {
    // if exists, increase qty
    item.qty += 1;
  }

  // update product button to show quantity
  btn.textContent = `ADDED (${item.qty})`;

  // recalc total and render
  updateTotal();
  renderCart();
}

// recompute total from cart (safe & reliable)
function updateTotal() {
  total = cart.reduce((sum, it) => sum + it.price * it.qty, 0);
  const totalEl = document.getElementById('total');
  if (totalEl) totalEl.textContent = total;
}

// render cart items
function renderCart() {
  const cartdiv = document.getElementById('cart-div');
  const totalEl = document.getElementById('total');

  if (!cartdiv) return;

  if (cart.length === 0) {
    cartdiv.innerHTML = 'Your cart is Empty..';
    if (totalEl) totalEl.textContent = '0';
    return;
  }

  cartdiv.innerHTML = cart
    .map((item, index) => {
      // ensure qty exists
      if (!item.qty) item.qty = 1;
      const lineTotal = item.price * item.qty;
      return `
      <span>
        <div style="border-bottom:1px solid gray; padding:10px; margin-left:20px">
            <img src="${item.img || ''}" width="80" height="80" border-radius='10px' alt="${item.name}">
            <p>${item.name} - ₹${item.price}</p>

            <div>
                <button onclick="decrease(${index})">-</button>
                <span style="margin:0 10px;">${item.qty}</span>
                <button onclick="increase(${index})">+</button>
            </div>
            </span>

            <button onclick="removeItem(${index})" class='re-btn' style="margin-top:5px;">Remove</button>

            <div style="font-size:0.9em;color:#555;">Line total: ₹${lineTotal}</div>
        </div>
      `;
    })
    .join('');

  // update total display
  if (totalEl) totalEl.textContent = total;
}

// increase qty from cart UI
function increase(index) {
  if (!cart[index]) return;
  cart[index].qty += 1;
  // update product button if we have its reference
  if (cart[index].btnRef) cart[index].btnRef.textContent = `ADDED (${cart[index].qty})`;
  updateTotal();
  renderCart();
}

// decrease qty from cart UI
function decrease(index) {
  if (!cart[index]) return;
  cart[index].qty -= 1;
  if (cart[index].qty <= 0) {
    // reset product button text if available
    if (cart[index].btnRef) cart[index].btnRef.textContent = 'Order now';
    cart.splice(index, 1);
  } else {
    if (cart[index].btnRef) cart[index].btnRef.textContent = `ADDED (${cart[index].qty})`;
  }
  updateTotal();
  renderCart();
}

// remove entire item (used by Remove button)
function removeItem(index) {
  if (!cart[index]) return;
  // reset product button text if we stored it
  if (cart[index].btnRef) cart[index].btnRef.textContent = 'ADD';
  cart.splice(index, 1);
  updateTotal();
  renderCart();
}

// Cart page functions (keep as you had)
let cartpage = document.getElementById('cart-page')

function clo(){
    cartpage.style.display='none'
}

let cartlink = document.getElementById('cartlink')

function openCart(event) {
    event.preventDefault();       // stop link navigation
    event.stopPropagation();      // stop bubbling
    cartpage.style.display='block'
}


 function submit() {
        if (cart.length === 0) {
            alert('Your Cart is Empty Please Add The Dish.');
        } else {
            alert('Your Dish Order Submitted.');
        }
    }


 function cleare() {
        cart = [];
        total = 0;
        renderCart();
        alert('Your Cart is Clear...')
    }