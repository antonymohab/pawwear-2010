/* ============================================================
   PawWear shopping cart
   Plain JavaScript, no libraries. Made in Notepad.
   ============================================================ */

var PAWWEAR_CART_KEY = 'pawwear_cart_v1';

function pawwearCartRead() {
	var raw = null;
	try { raw = window.localStorage.getItem(PAWWEAR_CART_KEY); } catch (e) { raw = null; }
	if (!raw) { return []; }
	try {
		var data = JSON.parse(raw);
		return (data && data.length) ? data : [];
	} catch (e) { return []; }
}

function pawwearCartSave(items) {
	try { window.localStorage.setItem(PAWWEAR_CART_KEY, JSON.stringify(items)); } catch (e) {}
}

function pawwearCartAdd(name, price) {
	var items = pawwearCartRead();
	var found = false;
	for (var i = 0; i < items.length; i++) {
		if (items[i].name === name) { items[i].qty = items[i].qty + 1; found = true; }
	}
	if (!found) { items.push({ name: name, price: price, qty: 1 }); }
	pawwearCartSave(items);
	alert('Added to the cart: ' + name + '\n\nClick "Cart" in the blue menu at the top of the page to see your order.');
}

function pawwearCartCount() {
	var items = pawwearCartRead(), n = 0;
	for (var i = 0; i < items.length; i++) { n = n + items[i].qty; }
	return n;
}

function pawwearCartSetQty(name, qty) {
	var items = pawwearCartRead();
	qty = parseInt(qty, 10);
	if (isNaN(qty) || qty < 1) { qty = 1; }
	if (qty > 99) { qty = 99; }
	for (var i = 0; i < items.length; i++) {
		if (items[i].name === name) { items[i].qty = qty; }
	}
	pawwearCartSave(items);
	pawwearCartRender();
}

function pawwearCartRemove(name) {
	var items = pawwearCartRead(), keep = [];
	for (var i = 0; i < items.length; i++) {
		if (items[i].name !== name) { keep.push(items[i]); }
	}
	pawwearCartSave(keep);
	pawwearCartRender();
}

function pawwearCartEmpty() {
	pawwearCartSave([]);
	pawwearCartRender();
}

function pawwearCartCheckout() {
	var items = pawwearCartRead();
	if (!items.length) { return; }
	var total = 0;
	for (var i = 0; i < items.length; i++) { total = total + items[i].price * items[i].qty; }
	pawwearCartSave([]);
	var area = document.getElementById('cartArea');
	var msg = document.getElementById('orderMsg');
	if (area) { area.innerHTML = '<p>Your cart is empty.</p>'; }
	if (msg) {
		msg.innerHTML = '<b>Thank you! Your order was received.</b><br>' +
			'We will email you within one working day to confirm your order for EGP ' + total +
			' and arrange delivery. This is a student project, so no payment is taken.';
		msg.style.display = 'block';
	}
	window.scrollTo(0, 0);
}

function pawwearCartRender() {
	var area = document.getElementById('cartArea');
	if (!area) { return; }
	var items = pawwearCartRead();
	if (!items.length) {
		area.innerHTML = '<p>Your cart is empty.</p>\n' +
			'<p><a href="products.html">Have a look at our products</a></p>';
		return;
	}
	var html = '';
	html += '<table class="datagrid" border="0" cellpadding="0" cellspacing="0">\n';
	html += '<tr><th>Item</th><th>Price</th><th>Quantity</th><th>Subtotal</th><th>&nbsp;</th></tr>\n';
	var total = 0;
	for (var i = 0; i < items.length; i++) {
		var it = items[i];
		var sub = it.price * it.qty;
		total = total + sub;
		html += '<tr' + (i % 2 ? ' class="alt"' : '') + '>';
		html += '<td><b>' + it.name + '</b></td>';
		html += '<td>EGP ' + it.price + '</td>';
		html += '<td><input type="text" class="text" size="3" value="' + it.qty + '" ' +
			'onchange="pawwearCartSetQty(\'' + it.name + '\', this.value)"> ' +
			'<input type="button" class="button" value="Update" ' +
			'onclick="pawwearCartSetQty(\'' + it.name + '\', this.parentNode.getElementsByTagName(\'input\')[0].value)"></td>';
		html += '<td>EGP ' + sub + '</td>';
		html += '<td><a href="#" onclick="pawwearCartRemove(\'' + it.name + '\'); return false;">remove</a></td>';
		html += '</tr>\n';
	}
	html += '<tr><td colspan="3" align="right"><b>TOTAL</b></td>';
	html += '<td colspan="2"><b class="price">EGP ' + total + '</b></td></tr>\n';
	html += '</table>\n';
	html += '<p><input type="button" class="button" value="Checkout" onclick="pawwearCartCheckout()"> ' +
		'&nbsp; <a href="products.html">&lt;&lt; keep shopping</a> &nbsp; ' +
		'<a href="#" onclick="pawwearCartEmpty(); return false;">empty the cart</a></p>';
	area.innerHTML = html;
}

if (window.addEventListener) {
	window.addEventListener('load', pawwearCartRender, false);
} else if (window.attachEvent) {
	window.attachEvent('onload', pawwearCartRender);
}
