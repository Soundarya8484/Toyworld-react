import React from 'react';

export default function CartPage(){
 return (
<main>

<section aria-labelledby="cart-heading">
<h1 id="cart-heading">Your cart</h1>
<p>Free shipping over ₹200.</p>

<ul id="cart-items">

</ul>
<p>Want to add more? <a href="shop.html">Continue shopping</a></p>
</section>

<section aria-labelledby="summary-heading">
<h2 id="summary-heading">Order summary</h2>
<p>Subtotal: ₹<span id="cart-subtotal">0</span></p>
<p>Shipping: Free</p>
<p>Total: ₹<span id="cart-total">0</span></p>
<a href="checkout.html">Proceed to checkout</a>
<a href="shop.html">Continue shopping</a>
</section>

<section aria-labelledby="cart-enquiry-heading">
<h2 id="cart-enquiry-heading">Quick enquiry</h2>
<p>Have a question about your order? Send us a message.</p>
<form action="enquiry.html" method="post">
<label htmlFor="enquiry-name">Name</label>
<input type="text" id="enquiry-name" name="name" autoComplete="name" required />
<label htmlFor="enquiry-contact">Email / mobile</label>
<input type="text" id="enquiry-contact" name="contact" autoComplete="email" required />
<label htmlFor="enquiry-message">Message</label>
<textarea id="enquiry-message" name="message" rows="4" required></textarea>
<button type="submit">Send enquiry</button>
</form>
</section>
</main>
 );
}
