import { useEffect, useState } from "react";
import { Trash2, Pencil, Plus, X } from "lucide-react";
import api from "../utils/api.js";
import { useAuth } from "../context/AuthContext.jsx";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  image: "",
  category: "Shirts",
  size: "",
  color: "",
  stock: "",
};

const AdminDashboardPage = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const authHeader = { headers: { Authorization: `Bearer ${user.token}` } };

  const fetchProducts = async () => {
    setLoading(true);
    const { data } = await api.get("/products");
    setProducts(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const openNewForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setForm({
      name: product.name,
      description: product.description,
      price: product.price,
      image: product.image,
      category: product.category,
      size: product.size?.join(", ") || "",
      color: product.color || "",
      stock: product.stock,
    });
    setEditingId(product._id);
    setShowForm(true);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
      size: form.size
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    try {
      if (editingId) {
        await api.put(`/products/${editingId}`, payload, authHeader);
      } else {
        await api.post("/products", payload, authHeader);
      }
      setShowForm(false);
      fetchProducts();
    } catch (err) {
      setError(err.response?.data?.message || "Could not save product");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this product?")) return;
    await api.delete(`/products/${id}`, authHeader);
    fetchProducts();
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="font-display text-3xl text-primary">Admin Dashboard</h1>
        <button
          onClick={openNewForm}
          className="flex items-center gap-2 bg-primary text-secondary px-5 py-2.5 rounded-card font-accent text-sm hover:bg-gold hover:text-primary transition-colors"
        >
          <Plus size={16} /> Add Product
        </button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="h-16 rounded-card skeleton" />
          ))}
        </div>
      ) : (
        <div className="bg-secondary border border-primary/10 rounded-card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-canvas text-primary/50 font-accent text-xs uppercase">
              <tr>
                <th className="text-left px-4 py-3">Product</th>
                <th className="text-left px-4 py-3">Category</th>
                <th className="text-left px-4 py-3">Price</th>
                <th className="text-left px-4 py-3">Stock</th>
                <th className="text-right px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p._id} className="border-t border-primary/10">
                  <td className="px-4 py-3 flex items-center gap-3">
                    <img src={p.image} alt={p.name} className="w-10 h-10 rounded object-cover" />
                    <span className="text-primary">{p.name}</span>
                  </td>
                  <td className="px-4 py-3 text-primary/60">{p.category}</td>
                  <td className="px-4 py-3 text-primary/60">₹{p.price}</td>
                  <td className="px-4 py-3 text-primary/60">{p.stock}</td>
                  <td className="px-4 py-3">
                    <div className="flex justify-end gap-3">
                      <button onClick={() => openEditForm(p)} className="text-primary/50 hover:text-gold">
                        <Pencil size={16} />
                      </button>
                      <button onClick={() => handleDelete(p._id)} className="text-primary/50 hover:text-error">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {products.length === 0 && (
            <p className="text-center text-primary/40 text-sm py-8">No products yet - add your first one!</p>
          )}
        </div>
      )}

      {/* Add / Edit Product Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/40 p-4">
          <div className="bg-secondary rounded-card p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto reveal">
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-display text-xl text-primary">
                {editingId ? "Edit Product" : "Add Product"}
              </h2>
              <button onClick={() => setShowForm(false)}>
                <X size={20} className="text-primary/50" />
              </button>
            </div>

            {error && <p className="text-error text-sm mb-3">{error}</p>}

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Product Name"
                required
                className="w-full border border-primary/15 rounded-card px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Description"
                required
                rows={3}
                className="w-full border border-primary/15 rounded-card px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  name="price"
                  type="number"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="Price (₹)"
                  required
                  className="border border-primary/15 rounded-card px-3 py-2 text-sm focus:outline-none focus:border-gold"
                />
                <input
                  name="stock"
                  type="number"
                  value={form.stock}
                  onChange={handleChange}
                  placeholder="Stock"
                  required
                  className="border border-primary/15 rounded-card px-3 py-2 text-sm focus:outline-none focus:border-gold"
                />
              </div>
              <input
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="Image URL"
                required
                className="w-full border border-primary/15 rounded-card px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="border border-primary/15 rounded-card px-3 py-2 text-sm focus:outline-none focus:border-gold"
                >
                  <option>Shirts</option>
                  <option>Blazers</option>
                  <option>Jackets</option>
                  <option>Trousers</option>
                </select>
                <input
                  name="color"
                  value={form.color}
                  onChange={handleChange}
                  placeholder="Color"
                  className="border border-primary/15 rounded-card px-3 py-2 text-sm focus:outline-none focus:border-gold"
                />
              </div>
              <input
                name="size"
                value={form.size}
                onChange={handleChange}
                placeholder="Sizes (comma-separated, e.g. S, M, L, XL)"
                className="w-full border border-primary/15 rounded-card px-3 py-2 text-sm focus:outline-none focus:border-gold"
              />

              <button
                type="submit"
                className="w-full bg-primary text-secondary py-2.5 rounded-card font-accent text-sm hover:bg-gold hover:text-primary transition-colors"
              >
                {editingId ? "Save Changes" : "Add Product"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboardPage;
