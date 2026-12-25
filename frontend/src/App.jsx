import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import Home from './pages/Home/Home';
import Catalog from './pages/Catalog/Catalog';
import AboutUs from './pages/AboutUs/AboutUs';
import WhyVDS from './pages/WhyVDS/WhyVDS';
import ProductDetail from './pages/ProductDetail/ProductDetail';
import RequestQuote from './pages/RequestQuote/RequestQuote';
import Success from './pages/Success/Success';
import Cart from './pages/Cart/Cart';
import Checkout from './pages/Checkout/Checkout';
import QuoteList from './pages/QuoteList/QuoteList';
import ProbeRepair from './pages/ProbeRepair/ProbeRepair';
import Procurement from './pages/Procurement/Procurement';
import OrderingDelivery from './pages/OrderingDelivery/OrderingDelivery';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import Profile from './pages/Profile/Profile';
import OrderHistory from './pages/Orders/OrderHistory';
import Quality from './pages/Quality/Quality';
import ARTGGuide from './pages/ARTGGuide/ARTGGuide';
import Insights from './pages/Insights/Insights';
import TradeAccount from './pages/TradeAccount/TradeAccount';
import Terms from './pages/Terms/Terms';
import PolicyPage from './pages/Policies/PolicyPage';
import AdminPortal from './pages/Admin/AdminPortal';
import ScrollToTop from './components/ScrollToTop';
import RouteMetaUpdater from './components/SEO/RouteMetaUpdater';
import { CartProvider } from './context/CartContext';
import { QuoteProvider } from './context/QuoteContext';
import { AuthProvider } from './context/AuthContext';
import { GoogleOAuthProvider } from '@react-oauth/google';

function LayoutWrapper({ children }) {
  const location = useLocation();
  const isAdminPath = location.pathname.startsWith('/vds-internal-ops') || location.pathname.startsWith('/admin');

  return (
    <>
      <ScrollToTop />
      <RouteMetaUpdater />
      {!isAdminPath && <Header />}
      {children}
      {!isAdminPath && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || 'placeholder'}>
    <AuthProvider>
      <CartProvider>
        <QuoteProvider>
      <BrowserRouter>
        <LayoutWrapper>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Catalog />} />
            <Route path="/products/:categorySlug" element={<Catalog />} />
            <Route path="/catalog" element={<Catalog />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/quote" element={<QuoteList />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/orders" element={<OrderHistory />} />
            <Route path="/support" element={<OrderingDelivery />} />
            <Route path="/probe-repair" element={<ProbeRepair />} />
            <Route path="/industries" element={<Navigate to="/" replace />} />
            <Route path="/industries/*" element={<Navigate to="/" replace />} />
            <Route path="/procurement" element={<Procurement />} />
            {/* <Route path="/categories" element={<Categories />} /> */}
            <Route path="/beyond-the-shelf" element={<Navigate to="/about" replace />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/why-vds" element={<WhyVDS />} />
            <Route path="/quality" element={<Quality />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="/insights/artg-guide" element={<ARTGGuide />} />
            <Route path="/account" element={<TradeAccount />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/request-quote" element={<RequestQuote />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/terms-and-conditions" element={<Navigate to="/terms" replace />} />
            <Route path="/privacy-policy" element={<PolicyPage policyKey="privacy-policy" />} />
            <Route path="/privacy" element={<Navigate to="/privacy-policy" replace />} />
            <Route path="/delivery-supply-continuity-guide" element={<PolicyPage policyKey="delivery-continuity" />} />
            <Route path="/healthcare-supply-capability-statement" element={<PolicyPage policyKey="capability-statement" />} />
            <Route path="/product-quality-complaints-and-recalls-policy" element={<PolicyPage policyKey="quality-recall-policy" />} />
            <Route path="/supplier-code-and-ethical-sourcing-policy" element={<PolicyPage policyKey="supplier-code" />} />
            <Route path="/success" element={<Success />} />
            {/* Operations & Admin Portal */}
            <Route path="/admin" element={<AdminPortal />} />
            <Route path="/admin/*" element={<AdminPortal />} />
            <Route path="/vds-internal-ops" element={<AdminPortal />} />
            <Route path="/vds-internal-ops/*" element={<AdminPortal />} />
          </Routes>
        </LayoutWrapper>
      </BrowserRouter>
      </QuoteProvider>
    </CartProvider>
    </AuthProvider>
    </GoogleOAuthProvider>
  );
}
