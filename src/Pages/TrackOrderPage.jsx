import React from 'react';

export default function TrackOrderPage(){
 return (
<main>
<section aria-labelledby="track-heading" className="track-card">
<h1 id="track-heading">Track your order</h1>
<p>Enter your order number and the email address you used at checkout. We'll show you where your order is.</p>
<form id="track-form" action="track-order.html" method="get">
<label htmlFor="track-order">Order number</label>
<input type="text" id="track-order" name="order" placeholder="For example, TW-10482" required />
<label htmlFor="track-email">Email address</label>
<input type="email" id="track-email" name="email" autoComplete="email" required />
<button type="submit">Track order</button>
</form>
<p className="track-note">Can't find your order number? <a href="contact-us.html">Contact us</a> and we'll help.</p>
</section>
</main>
 );
}
