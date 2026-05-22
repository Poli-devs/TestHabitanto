import { useEffect, useState, useMemo } from "react";
import { useProductStore } from "../store/useProductStore";
import type { Product } from "../../domain/models/Product";
import './admin.css';

export const AdminPage = () => {
  const { products, isLoading: isLoadingProducts, error: errorProducts, fetchProducts, addProduct, updateProduct, deleteProduct } = useProductStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'add' | 'edit' | 'view'>('add');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({ title: '', price: 0, description: '', category: '', image: '' });
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = useMemo(() => {
    if (!searchTerm) return products;
    return products.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [products, searchTerm]);

  const openModal = (mode: 'add' | 'edit' | 'view', product?: Product) => {
    setModalMode(mode);
    setEditingProduct(product || null);
    if (product) {
      setFormData({ 
        title: product.title, 
        price: product.price, 
        description: product.description, 
        category: product.category, 
        image: product.image 
      });
    } else {
      setFormData({ title: '', price: 0, description: '', category: '', image: '' });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (modalMode === 'view') {
      setIsModalOpen(false);
      return;
    }
    
    if (editingProduct && modalMode === 'edit') {
      await updateProduct(editingProduct.id, formData);
    } else {
      await addProduct({
        ...formData,
        rating: { rate: 0, count: 0 }
      });
    }
    setIsModalOpen(false);
  };

  if (isLoadingProducts && products.length === 0) return <div className="loading">Cargando panel...</div>;
  if (errorProducts) return <div className="error">Error: {errorProducts}</div>;

  const isReadOnly = modalMode === 'view';

  return (
    <div className="products-container">
      <div className="admin-sticky-header">
        <header className="store-header" style={{ marginBottom: '0', borderBottom: 'none', paddingBottom: 0 }}>
          <div className="store-brand">
            <h1 className="store-title" style={{ fontSize: '1.8rem' }}>Fake Store <span style={{ fontSize: '1rem', color: '#6b7280', fontWeight: 'normal' }}>(Admin)</span></h1>
          </div>
        </header>
        
        <div className="admin-header-controls">
          <div className="store-search" style={{ margin: 0, flexGrow: 1, maxWidth: '600px' }}>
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
          <button className="btn btn-primary" onClick={() => openModal('add')} style={{ whiteSpace: 'nowrap' }}>+ Nuevo Producto</button>
        </div>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Imagen</th>
              <th>Título</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id}>
                <td>{product.id}</td>
                <td>
                  <img src={product.image} alt={product.title} style={{ width: '40px', height: '40px', objectFit: 'contain' }} />
                </td>
                <td style={{ maxWidth: '200px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {product.title}
                </td>
                <td style={{ textTransform: 'capitalize' }}>{product.category}</td>
                <td>${product.price.toFixed(2)}</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button className="btn btn-secondary" style={{ padding: '0.4rem 0.8rem' }} onClick={() => openModal('view', product)}>Ver</button>
                    <button className="btn btn-edit" style={{ padding: '0.4rem 0.8rem', margin: 0 }} onClick={() => openModal('edit', product)}>Editar</button>
                    <button className="btn btn-danger" style={{ padding: '0.4rem 0.8rem', margin: 0 }} onClick={() => deleteProduct(product.id)}>Eliminar</button>
                  </div>
                </td>
              </tr>
            ))}
            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan={6} style={{ textAlign: 'center', padding: '2rem' }}>No se encontraron productos.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>
              {modalMode === 'add' ? 'Nuevo Producto' : 
               modalMode === 'edit' ? 'Editar Producto' : 
               'Detalles del Producto'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Título</label>
                <input required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} disabled={isReadOnly} />
              </div>
              <div className="form-group">
                <label>Precio</label>
                <input type="number" step="0.01" required value={formData.price} onChange={e => setFormData({...formData, price: parseFloat(e.target.value)})} disabled={isReadOnly} />
              </div>
              <div className="form-group">
                <label>Categoría</label>
                <input required value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} disabled={isReadOnly} />
              </div>
              <div className="form-group">
                <label>Imagen (URL)</label>
                {formData.image && (
                  <div style={{ marginBottom: '0.75rem', textAlign: 'center', backgroundColor: '#f9fafb', padding: '0.5rem', borderRadius: '8px' }}>
                    <img src={formData.image} alt="Preview" style={{ maxHeight: '120px', objectFit: 'contain' }} />
                  </div>
                )}
                <input required value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} disabled={isReadOnly} />
              </div>
              <div className="form-group">
                <label>Descripción</label>
                <textarea required rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} disabled={isReadOnly} />
              </div>
              <div className="modal-actions">
                {isReadOnly ? (
                  <button type="button" className="btn btn-primary" onClick={() => setIsModalOpen(false)}>Cerrar</button>
                ) : (
                  <>
                    <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>Cancelar</button>
                    <button type="submit" className="btn btn-primary">Guardar</button>
                  </>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
