import React from 'react';

export default function FaqPage(){
 return (
<main>
<section aria-labelledby="faq-heading" className="faq-intro">
<h1 id="faq-heading">Frequently asked questions</h1>
<p>Find quick answers about orders, shipping, returns, gifts, and your account. If you can't find what you need, <a href="contact-us.html">contact us</a> and we'll help.</p>
</section>
<section aria-labelledby="faq-orders">
<h2 id="faq-orders">Orders</h2>
<details>
<summary>How do I place an order?</summary>
<p>Choose a toy, select the quantity, and click Add to cart. When you're ready, open your cart and click Proceed to checkout.</p>
</details>
<details>
<summary>Which payment methods can I use?</summary>
<p>You can pay with cash on delivery, a credit or debit card, or UPI. You choose your payment method at checkout.</p>
</details>
<details>
<summary>Can I change or cancel my order?</summary>
<p>Contact us as soon as possible with your order details. We'll do our best to update or cancel it before it's dispatched.</p>
</details>
</section>
<section aria-labelledby="faq-shipping">
<h2 id="faq-shipping">Shipping</h2>
<details>
<summary>Is shipping free?</summary>
<p>Yes. Shipping is free on all orders over ₹200.</p>
</details>
<details>
<summary>How long does delivery take?</summary>
<p>Most orders arrive within a few working days. You'll see the estimated delivery date at checkout.</p>
</details>
<details>
<summary>Can I track my order?</summary>
<p>Yes. Once your order is dispatched, you'll receive a tracking link by email. You can also check the status on our Track your order page.</p>
</details>
</section>
<section aria-labelledby="faq-returns">
<h2 id="faq-returns">Returns and refunds</h2>
<details>
<summary>What is your return policy?</summary>
<p>You can return most items within 7 days of delivery, as long as they are unused and in their original packaging.</p>
</details>
<details>
<summary>When will I get my refund?</summary>
<p>Refunds are processed within a few working days after we receive your return.</p>
</details>
</section>
<section aria-labelledby="faq-gifts">
<h2 id="faq-gifts">Gifts</h2>
<details>
<summary>Can you gift-wrap my order?</summary>
<p>Yes. Choose gift wrap at checkout, and we'll wrap your toys with care.</p>
</details>
</section>
<section aria-labelledby="faq-account">
<h2 id="faq-account">Account</h2>
<details>
<summary>Do I need an account to shop?</summary>
<p>No. You can shop as a guest. An account lets you track your orders and save your wishlist.</p>
</details>
<details>
<summary>I forgot my password. What do I do?</summary>
<p>Click Forgot password on the login page, enter your email address, and we'll send you a link to reset it.</p>
</details>
</section>
</main>
 );
}
