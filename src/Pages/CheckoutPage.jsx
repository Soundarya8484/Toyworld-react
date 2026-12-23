import React from 'react';

export default function CheckoutPage(){
 return (
<main>
<h1>Checkout</h1>
<form action="checkout.html" method="post">
<fieldset>
<legend>Contact details</legend>
<label htmlFor="checkout-name">Full name</label>
<input type="text" id="checkout-name" name="name" autoComplete="name" required />
<label htmlFor="checkout-email">Email</label>
<input type="email" id="checkout-email" name="email" autoComplete="email" required />
<label htmlFor="checkout-phone">Phone</label>
<input type="tel" id="checkout-phone" name="phone" autoComplete="tel" required />
</fieldset>
<fieldset>
<legend>Shipping address</legend>
<label htmlFor="checkout-address">Address line</label>
<input type="text" id="checkout-address" name="address" autoComplete="street-address" required />
<label htmlFor="checkout-city">City</label>
<input type="text" id="checkout-city" name="city" autoComplete="address-level2" required />
<label htmlFor="checkout-state">State</label>
<input type="text" id="checkout-state" name="state" autoComplete="address-level1" required />
<label htmlFor="checkout-pincode">PIN code</label>
<input type="text" id="checkout-pincode" name="pincode" autoComplete="postal-code" required />
</fieldset>
<fieldset>
<legend>Gift wrap</legend>
<input type="checkbox" id="checkout-giftwrap" name="giftwrap" />
<label htmlFor="checkout-giftwrap">Add gift wrap</label>
</fieldset>
<div className="payment-block">
<h2>Payment</h2>
<p className="payment-note">All transactions are secure and encrypted.</p>
<div className="payment-options" role="radiogroup" aria-label="Payment method">
<label className="payment-option">
<input type="radio" name="payment" value="online" checked required />
<span className="payment-title">Secure online payment</span>
<span className="payment-badges" aria-hidden="true">
<span>UPI</span><span>Visa</span><span>Mastercard</span><span>+more</span>
</span>
</label>
<label className="payment-option">
<input type="radio" name="payment" value="cod" />
<span className="payment-title">Cash on delivery</span>
</label>
</div>
<p className="payment-info">You'll be taken to a secure page to complete your payment.</p>
</div>
<section aria-labelledby="checkout-summary-heading">
<h2 id="checkout-summary-heading">Order summary</h2>
<ul>
<li>Rainbow Stackers × 1: ₹349</li>
</ul>
<p>Subtotal: ₹349</p>
<p>Shipping: Free</p>
<p>Total: ₹349</p>
</section>
<button type="submit">Place order</button>
</form>
<p><a href="cart.html">Back to cart</a></p>
<section aria-labelledby="checkout-enquiry-heading">
<h2 id="checkout-enquiry-heading">Quick enquiry</h2>
<p>Need help before you pay? Send us a message.</p>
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
