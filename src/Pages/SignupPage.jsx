import React from 'react';

export default function SignupPage(){
 return (
<main>
<section aria-labelledby="signup-heading">
<h1 id="signup-heading">Create your account</h1>
<p>Create a ToyWorld account to track your orders, save your wishlist, and check out faster.</p>
<form action="signup.html" method="post">
<label htmlFor="signup-name">Full name</label>
<input type="text" id="signup-name" name="name" autoComplete="name" required />
<label htmlFor="signup-email">Email</label>
<input type="email" id="signup-email" name="email" autoComplete="email" required />
<label htmlFor="signup-phone">Phone (optional)</label>
<input type="tel" id="signup-phone" name="phone" autoComplete="tel" />
<label htmlFor="signup-password">Password</label>
<input type="password" id="signup-password" name="password" autoComplete="new-password" required />
<label htmlFor="signup-confirm">Confirm password</label>
<input type="password" id="signup-confirm" name="confirm_password" autoComplete="new-password" required />
<input type="checkbox" id="signup-terms" name="terms" required />
<label htmlFor="signup-terms">I agree to the <a href="terms-and-conditions.html">Terms and Conditions</a> and <a href="privacy-policy.html">Privacy Policy</a></label>
<button type="submit">Create account</button>
</form>
<p>Already have an account? <a href="login.html">Log in</a></p>
</section>
</main>
 );
}
