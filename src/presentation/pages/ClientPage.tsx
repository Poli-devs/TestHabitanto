import { useEffect, useState, useMemo } from "react";
import { useProductStore } from "../store/useProductStore";
import { useAuthStore } from "../store/useAuthStore";
import { useCartStore } from "../store/useCartStore";
import './client.css';

export const ClientPage = () => {
  const { products, isLoading: isLoadingProducts, error: errorProducts, fetchProducts } = useProductStore();
  const { cart, isLoading: isLoadingCart, addToCart, fetchUserCart, clearCart } = useCartStore();
  const { user } = useAuthStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    fetchProducts();
    if (user?.id) {
      fetchUserCart(user.id);
    }
  }, [fetchProducts, fetchUserCart, user?.id]);

  const categories = useMemo(() => {
    const cats = new Set(products.map(p => p.category));
    return ['Todos', ...Array.from(cats)];
  }, [products]);

  const filteredProducts = useMemo(() => {
    let filtered = products;
    if (selectedCategory !== 'Todos') {
      filtered = filtered.filter(p => p.category === selectedCategory);
    }
    if (searchTerm) {
      filtered = filtered.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));
    }
    return filtered;
  }, [products, searchTerm, selectedCategory]);

  const handleAddToCart = async (productId: number, category: string) => {
    await addToCart(productId);
    
    const catTranslate: Record<string, string> = {
      "men's clothing": "ropa de hombre",
      "women's clothing": "ropa de mujer",
      "jewelery": "joya",
      "electronics": "electrónico"
    };
    
    const translated = catTranslate[category] || category;
    setToastMessage(`agregaste: ${translated}`);
    
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  if (isLoadingProducts && products.length === 0) return <div className="loading">Cargando catálogo...</div>;
  if (errorProducts) return <div className="error">Error: {errorProducts}</div>;

  const totalItemsInCart = cart?.products.reduce((acc, item) => acc + item.quantity, 0) || 0;

  return (
    <div className="products-container">
      {/* Header Pegajoso (Sticky) */}
      <div className="sticky-header">
        <header className="store-header">
          <div className="store-brand">
            <h1 className="store-title">Fake Store</h1>
          </div>
          
          <div className="store-search">
            <div className="search-input-wrapper">
              <span className="search-icon">🔍</span>
              <input 
                type="text" 
                placeholder="Buscar productos por título..." 
                className="store-search-bar"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="store-header-actions">
            <div className="cart-container">
              <div className="cart-icon-wrapper">
                <span className="cart-icon">🛒</span>
                {totalItemsInCart > 0 && <span className="cart-badge">{totalItemsInCart}</span>}
              </div>
              {totalItemsInCart > 0 && (
                <button 
                  onClick={clearCart} 
                  className="clear-cart-btn" 
                  disabled={isLoadingCart}
                  title="Vaciar carrito"
                >
                  🗑️ Vaciar
                </button>
              )}
            </div>
          </div>
        </header>

        <div className="categories-scroll-wrapper">
          <ul className="categories-list">
            {categories.map(cat => (
              <li 
                key={cat} 
                className={`category-item ${selectedCategory === cat ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="products-scroll-area">
        <div className="products-grid">
          {filteredProducts.map((product) => {
            const productInCart = cart?.products.find(p => p.productId === product.id);
            const quantity = productInCart ? productInCart.quantity : 0;
            
            return (
              <div key={product.id} className="product-card">
                <div className="image-container">
                  <img src={product.image} alt={product.title} className="product-image" />
                </div>
                <div className="product-info">
                  <h3 className="product-title" title={product.title}>{product.title}</h3>
                  <div className="product-bottom-row">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                      <span className="product-price">${product.price.toFixed(2)}</span>
                      {quantity > 0 && (
                        <span className="qty-badge" title={`${quantity} en carrito`}>{quantity}</span>
                      )}
                    </div>
                    <button 
                      className="add-cart-icon-btn" 
                      onClick={() => handleAddToCart(product.id, product.category)}
                      aria-label="Agregar al carrito"
                      title="Agregar al carrito"
                    >
                      🛒
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {toastMessage && (
        <div className="toast-notification">
          ✅ {toastMessage}
        </div>
      )}
    </div>
  );
};
