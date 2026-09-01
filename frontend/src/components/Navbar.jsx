import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Search, Heart, ShoppingBag, User, Menu, X, ChevronDown } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";
import { useWishlist } from "../context/WishlistContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Navbar = () => {
  const { cartItems } = useCart();
  const { wishlistItems } = useWishlist();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [keyword, setKeyword] = useState("");

  const accountRef = useRef(null);
  const totalItemsInCart = cartItems.reduce((sum, item) => sum + item.qty, 0);

  // Navbar goes solid once the page is scrolled a little
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the account dropdown if you click outside of it
  useEffect(() => {
    const onClick = (e) => {
      if (accountRef.current && !accountRef.current.contains(e.target)) {
        setAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/?keyword=${encodeURIComponent(keyword)}`);
      window.scrollTo({ top: 0, behavior: "smooth" });
      setSearchOpen(false);
      setKeyword("");
    }
  };

  const handleNavClick = (link) => {
    const target = link === "Home" ? "/" : `/?category=${link}`;
    const isSamePage = location.pathname === "/" && location.search === (link === "Home" ? "" : `?category=${link}`);

    setMobileOpen(false);
    setAccountOpen(false);

    if (isSamePage) {
      const section = document.getElementById("new-arrivals");
      section?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    navigate(target);
    if (link === "Home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const navLinks = ["Home", "Shirts", "Blazers", "Jackets", "Trousers"];

  return (
    <nav
      className={`sticky top-0 z-30 transition-all duration-300 ${
        scrolled ? "bg-secondary/95 backdrop-blur shadow-sm" : "bg-secondary"
      } border-b border-primary/10`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="font-display text-2xl font-semibold tracking-wide text-primary">
          WEARZA
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8 font-accent text-sm text-primary/80">
          {navLinks.map((link) => {
            const target = link === "Home" ? "/" : `/?category=${link}`;
            const isActive =
              link === "Home"
                ? location.pathname === "/" && !location.search
                : location.pathname === "/" && location.search === `?category=${link}`;

            return (
              <Link
                key={link}
                to={target}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link);
                }}
                className={`hover:text-gold transition-colors ${isActive ? "text-gold font-semibold" : ""}`}
              >
                {link}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-5">
          <button onClick={() => setSearchOpen((s) => !s)} aria-label="Search">
            <Search size={19} className="text-primary hover:text-gold transition-colors" />
          </button>

          <Link to="/wishlist" className="relative hidden sm:block">
            <Heart size={19} className="text-primary/70 hover:text-gold transition-colors" />
            {wishlistItems.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-primary text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistItems.length}
              </span>
            )}
          </Link>

          <Link to="/cart" className="relative">
            <ShoppingBag size={19} className="text-primary hover:text-gold transition-colors" />
            {totalItemsInCart > 0 && (
              <span className="absolute -top-2 -right-2 bg-gold text-primary text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {totalItemsInCart}
              </span>
            )}
          </Link>

          {/* Account dropdown */}
          <div className="relative" ref={accountRef}>
            {user ? (
              <button
                onClick={() => setAccountOpen((o) => !o)}
                className="flex items-center gap-1 text-primary hover:text-gold transition-colors"
              >
                <User size={19} />
                <ChevronDown size={14} className={`transition-transform ${accountOpen ? "rotate-180" : ""}`} />
              </button>
            ) : (
              <Link to="/login" className="text-primary hover:text-gold transition-colors">
                <User size={19} />
              </Link>
            )}

            {user && accountOpen && (
              <div className="absolute right-0 mt-3 w-52 bg-secondary rounded-card shadow-lg border border-primary/10 py-2 reveal">
                <p className="px-4 py-2 text-xs font-accent text-primary/50 border-b border-primary/10">
                  Signed in as <span className="text-primary font-semibold">{user.name}</span>
                </p>
                <Link
                  to="/my-orders"
                  onClick={() => setAccountOpen(false)}
                  className="block px-4 py-2 text-sm text-primary hover:bg-canvas"
                >
                  My Orders
                </Link>
                {user.isAdmin && (
                  <Link
                    to="/admin"
                    onClick={() => setAccountOpen(false)}
                    className="block px-4 py-2 text-sm text-primary hover:bg-canvas"
                  >
                    Admin Dashboard
                  </Link>
                )}
                <button
                  onClick={() => {
                    logout();
                    setAccountOpen(false);
                    navigate("/");
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-error hover:bg-canvas"
                >
                  Logout
                </button>
              </div>
            )}
          </div>

          <button className="md:hidden" onClick={() => setMobileOpen(true)} aria-label="Menu">
            <Menu size={22} className="text-primary" />
          </button>
        </div>
      </div>

      {/* Animated search bar */}
      {searchOpen && (
        <div className="border-t border-primary/10 bg-secondary px-6 py-3 reveal">
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-2">
            <input
              autoFocus
              type="text"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search for jackets, dresses, shoes..."
              className="flex-1 border border-primary/15 rounded-card px-4 py-2 text-sm focus:outline-none focus:border-gold"
            />
            <button type="submit" className="bg-primary text-secondary px-5 py-2 rounded-card text-sm font-accent">
              Search
            </button>
          </form>
        </div>
      )}

      {/* Mobile slide-in menu */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="absolute inset-0 bg-primary/40" onClick={() => setMobileOpen(false)} />
        <div
          className={`absolute right-0 top-0 h-full w-72 bg-secondary p-6 shadow-xl transition-transform duration-300 ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <button onClick={() => setMobileOpen(false)} className="mb-8">
            <X size={22} className="text-primary" />
          </button>
          <div className="flex flex-col gap-5 font-accent text-primary">
            {navLinks.map((link) => {
              const target = link === "Home" ? "/" : `/?category=${link}`;
              const isActive =
                link === "Home"
                  ? location.pathname === "/" && !location.search
                  : location.pathname === "/" && location.search === `?category=${link}`;

              return (
                <Link
                  key={link}
                  to={target}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link);
                  }}
                  className={isActive ? "text-gold font-semibold" : ""}
                >
                  {link}
                </Link>
              );
            })}
            <hr className="border-primary/10" />
            {user ? (
              <>
                <Link to="/my-orders" onClick={() => setMobileOpen(false)}>My Orders</Link>
                {user.isAdmin && (
                  <Link to="/admin" onClick={() => setMobileOpen(false)}>Admin Dashboard</Link>
                )}
                <button
                  className="text-left text-error"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                    navigate("/");
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" onClick={() => setMobileOpen(false)}>Login</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
