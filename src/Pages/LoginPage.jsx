import React from 'react';

export default function LoginPage(){
 return (
<main>
<section aria-labelledby="login-heading">
<h1 id="login-heading">Log in to your account</h1>
<p>Welcome back! Log in to track your orders and manage your wishlist.</p>
<form action="login.html" method="post">
<label htmlFor="login-email">Email</label>
<input type="email" id="login-email" name="email" autoComplete="email" required />
<label htmlFor="login-password">Password</label>
<input type="password" id="login-password" name="password" autoComplete="current-password" required />
<input type="checkbox" id="login-remember" name="remember" />
<label htmlFor="login-remember">Remember me</label>
<button type="submit">Log in</button>
</form>
<p><a href="forgot-password.html">Forgot your password?</a></p>
<p>New to ToyWorld? <a href="signup.html">Create an account</a></p>
</section>
</main>
 );
}
