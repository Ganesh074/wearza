import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../utils/api.js";
import ProductCard from "../components/ProductCard.jsx";

const categories = ["Shirts", "Blazers", "Jackets", "Trousers"];

const HomePage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [keyword, setKeyword] = useState(searchParams.get("keyword") || "");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const activeCategory = searchParams.get("category") || "";

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (searchParams.get("keyword")) params.set("keyword", searchParams.get("keyword"));
      if (searchParams.get("category")) params.set("category", searchParams.get("category"));

      const { data } = await api.get(`/products?${params.toString()}`);
      setProducts(data);
      setError("");
    } catch (err) {
      setError("Could not load products. Is the backend server running?");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  useEffect(() => {
    if (activeCategory) {
      const section = document.getElementById("new-arrivals");
      section?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [activeCategory]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchParams(keyword ? { keyword } : {});
  };

  const handleCategoryClick = (cat) => {
    setSearchParams(activeCategory === cat ? {} : { category: cat });
  };

  return (
    <div>
      {/* Hero */}
      <div className="relative rounded-card overflow-hidden mb-12 reveal">
        <img
          src="https://res.cloudinary.com/ia4srry5/image/upload/v1788157336/Black_Modern_Grand_Opening_Store_Outdoor_Banne-10mb.jpg"
          alt="Wearza fashion banner"
          className="w-full h-[420px] object-cover"
        />
        {/* <div className="absolute inset-0 bg-primary/40 flex flex-col justify-center px-10">
          <p className="font-accent text-gold text-xs uppercase tracking-widest mb-3">New Season</p>
          <h1 className="font-display text-6xl md:text-7xl text-secondary leading-none">
            Wear Confidence.
          </h1>
          <p className="text-secondary/80 mt-3 max-w-md">
            Premium fashion curated for every style.
          </p>
          <div className="flex gap-4 mt-6">
            <a href="#new-arrivals" className="bg-gold text-primary px-6 py-3 rounded-card font-accent text-sm">
              Shop Now
            </a>
            <a
              href="#categories"
              className="border border-secondary text-secondary px-6 py-3 rounded-card font-accent text-sm hover:bg-secondary/10"
            >
              Explore Collection
            </a>
          </div>
        </div> */}
      </div>

      {/* Categories */}
      <div id="categories" className="mb-12 reveal">
        <h2 className="font-display text-2xl text-primary mb-4">Shop by Category</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`rounded-card p-6 text-left border transition-colors ${
                activeCategory === cat
                  ? "bg-primary text-secondary border-primary"
                  : "bg-secondary border-primary/10 hover:border-gold"
              }`}
            >
              <p className="font-display text-lg">{cat}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch} className="mb-8 flex gap-2 max-w-md">
        <input
          type="text"
          placeholder="Search jackets,shirts,trousers..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
          className="border border-primary/15 rounded-card px-4 py-2 flex-1 bg-secondary focus:outline-none focus:border-gold"
        />
        <button type="submit" className="bg-primary text-secondary px-6 py-2 rounded-card font-accent text-sm">
          Search
        </button>
      </form>

      {/* Product Grid */}
      <div id="new-arrivals">
        <h2 className="font-display text-2xl text-primary mb-4">
          {activeCategory ? activeCategory : "New Arrivals"}
        </h2>

        {loading && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] rounded-card skeleton" />
            ))}
          </div>
        )}

        {error && <p className="text-error font-accent text-sm">{error}</p>}

        {!loading && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}

        {!loading && products.length === 0 && !error && (
          <p className="text-primary/50 font-accent text-sm mt-4">
            No products found. Try a different search or category.
          </p>
        )}
      </div>
    </div>
  );
};

export default HomePage;
