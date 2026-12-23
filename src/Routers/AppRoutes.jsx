import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import PageShell from '../PageShell';
import { pageConfig } from '../pageConfig';
import AboutUsPage from '../Pages/AboutUsPage';
import BestsellersPage from '../Pages/BestsellersPage';
import CartPage from '../Pages/CartPage';
import CategoryArtsCraftsPage from '../Pages/CategoryArtsCraftsPage';
import CategoryBuildingToysPage from '../Pages/CategoryBuildingToysPage';
import CategoryGamesPuzzlesPage from '../Pages/CategoryGamesPuzzlesPage';
import CategoryOutdoorPlayPage from '../Pages/CategoryOutdoorPlayPage';
import CategoryPlushFriendsPage from '../Pages/CategoryPlushFriendsPage';
import CheckoutPage from '../Pages/CheckoutPage';
import ContactUsPage from '../Pages/ContactUsPage';
import FaqPage from '../Pages/FaqPage';
import ForgotPasswordPage from '../Pages/ForgotPasswordPage';
import GiftFinderPage from '../Pages/GiftFinderPage';
import IndexPage from '../Pages/IndexPage';
import LoginPage from '../Pages/LoginPage';
import PrivacyPolicyPage from '../Pages/PrivacyPolicyPage';
import ProductRainbowStackersPage from '../Pages/ProductRainbowStackersPage';
import ProductPage from '../Pages/ProductPage';
import RegexCheckPage from '../Pages/RegexCheckPage';
import SearchPage from '../Pages/SearchPage';
import ShippingReturnsPage from '../Pages/ShippingReturnsPage';
import ShopByAgePage from '../Pages/ShopByAgePage';
import ShopPage from '../Pages/ShopPage';
import SignupPage from '../Pages/SignupPage';
import TermsAndConditionsPage from '../Pages/TermsAndConditionsPage';
import TrackOrderPage from '../Pages/TrackOrderPage';

export default function AppRoutes(){
 return (
  <Routes>
   <Route path="/about-us.html" element={<PageShell config={pageConfig["about-us.html"]} standalone={false}><AboutUsPage /></PageShell>} />
   <Route path="/bestsellers.html" element={<PageShell config={pageConfig["bestsellers.html"]} standalone={false}><BestsellersPage /></PageShell>} />
   <Route path="/cart.html" element={<PageShell config={pageConfig["cart.html"]} standalone={false}><CartPage /></PageShell>} />
   <Route path="/category-arts-crafts.html" element={<PageShell config={pageConfig["category-arts-crafts.html"]} standalone={false}><CategoryArtsCraftsPage /></PageShell>} />
   <Route path="/category-building-toys.html" element={<PageShell config={pageConfig["category-building-toys.html"]} standalone={false}><CategoryBuildingToysPage /></PageShell>} />
   <Route path="/category-games-puzzles.html" element={<PageShell config={pageConfig["category-games-puzzles.html"]} standalone={false}><CategoryGamesPuzzlesPage /></PageShell>} />
   <Route path="/category-outdoor-play.html" element={<PageShell config={pageConfig["category-outdoor-play.html"]} standalone={false}><CategoryOutdoorPlayPage /></PageShell>} />
   <Route path="/category-plush-friends.html" element={<PageShell config={pageConfig["category-plush-friends.html"]} standalone={false}><CategoryPlushFriendsPage /></PageShell>} />
   <Route path="/checkout.html" element={<PageShell config={pageConfig["checkout.html"]} standalone={false}><CheckoutPage /></PageShell>} />
   <Route path="/contact-us.html" element={<PageShell config={pageConfig["contact-us.html"]} standalone={false}><ContactUsPage /></PageShell>} />
   <Route path="/faq.html" element={<PageShell config={pageConfig["faq.html"]} standalone={false}><FaqPage /></PageShell>} />
   <Route path="/forgot-password.html" element={<PageShell config={pageConfig["forgot-password.html"]} standalone={false}><ForgotPasswordPage /></PageShell>} />
   <Route path="/gift-finder.html" element={<PageShell config={pageConfig["gift-finder.html"]} standalone={false}><GiftFinderPage /></PageShell>} />
   <Route path="/" element={<PageShell config={pageConfig["index.html"]} standalone={false}><IndexPage /></PageShell>} />
   <Route path="/login.html" element={<PageShell config={pageConfig["login.html"]} standalone={false}><LoginPage /></PageShell>} />
   <Route path="/privacy-policy.html" element={<PageShell config={pageConfig["privacy-policy.html"]} standalone={false}><PrivacyPolicyPage /></PageShell>} />
   <Route path="/product-rainbow-stackers.html" element={<PageShell config={pageConfig["product-rainbow-stackers.html"]} standalone={false}><ProductRainbowStackersPage /></PageShell>} />
   <Route path="/product.html" element={<PageShell config={pageConfig["product.html"]} standalone={false}><ProductPage /></PageShell>} />
   <Route path="/regex-check.html" element={<PageShell config={pageConfig["regex-check.html"]} standalone={true}><RegexCheckPage /></PageShell>} />
   <Route path="/search.html" element={<PageShell config={pageConfig["search.html"]} standalone={false}><SearchPage /></PageShell>} />
   <Route path="/shipping-returns.html" element={<PageShell config={pageConfig["shipping-returns.html"]} standalone={false}><ShippingReturnsPage /></PageShell>} />
   <Route path="/shop-by-age.html" element={<PageShell config={pageConfig["shop-by-age.html"]} standalone={false}><ShopByAgePage /></PageShell>} />
   <Route path="/shop.html" element={<PageShell config={pageConfig["shop.html"]} standalone={false}><ShopPage /></PageShell>} />
   <Route path="/signup.html" element={<PageShell config={pageConfig["signup.html"]} standalone={false}><SignupPage /></PageShell>} />
   <Route path="/terms-and-conditions.html" element={<PageShell config={pageConfig["terms-and-conditions.html"]} standalone={false}><TermsAndConditionsPage /></PageShell>} />
   <Route path="/track-order.html" element={<PageShell config={pageConfig["track-order.html"]} standalone={false}><TrackOrderPage /></PageShell>} />
   <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
 );
}
