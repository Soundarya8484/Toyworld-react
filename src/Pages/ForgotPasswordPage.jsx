import React from 'react';

export default function ForgotPasswordPage(){
 return (
<main>
<section aria-labelledby="forgot-heading">
<h1 id="forgot-heading">Forgot your password?</h1>
<p>Enter the email address linked to your account, and we'll send you a link to reset your password.</p>
<form action="forgot-password.html" method="post">
<label htmlFor="forgot-email">Email</label>
<input type="email" id="forgot-email" name="email" autoComplete="email" required />
<button type="submit">Send reset link</button>
</form>
<p><a href="login.html">Back to log in</a></p>
</section>
</main>
 );
}
