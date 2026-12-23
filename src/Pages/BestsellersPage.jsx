import React from 'react';

export default function BestsellersPage(){
 return (
<main>
<section aria-labelledby="cart-heading">
<h1 id="cart-heading">Your cart</h1>
<p>Free shipping over ₹200.</p>
<ul>
<li>
<article aria-labelledby="cart-item-1">
<img src="/assets/homepage/images/product-rainbow-stackers.jpg" alt="Rainbow Stackers, a set of wooden arches in soft colours" width="120" height="120" />
<h2 id="cart-item-1">Rainbow Stackers</h2>
<p>₹349</p>
<label htmlFor="cart-qty-1">Quantity</label>
<input type="number" id="cart-qty-1" name="quantity_1" value="1" min="1" />
<button type="button">Remove</button>
</article>
</li>
</ul>
<p>Want to add more? <a href="shop.html">Continue shopping</a></p>
</section>
<section aria-labelledby="summary-heading">
<h2 id="summary-heading">Order summary</h2>
<p>Subtotal: ₹349</p>
<p>Shipping: Free</p>
<p>Total: ₹349</p>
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
