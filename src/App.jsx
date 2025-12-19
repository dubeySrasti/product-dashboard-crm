import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newProduct, setNewProduct] = useState({ title: '', price: '', description: '', category: '' });
  const [searchTerm, setSearchTerm] = useState('');
  const [editingProductId, setEditingProductId] = useState(null);

  // Fetch products from API
  useEffect(() => {
    axios.get('https://fakestoreapi.com/products')
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  // Add new product
  const handleAddProduct = () => {
    if (!newProduct.title || !newProduct.price) return alert('Title & Price required');
    
    axios.post('https://fakestoreapi.com/products', newProduct)
      .then(res => {
        setProducts([...products, res.data]);
        setNewProduct({ title: '', price: '', description: '', category: '' });
      })
      .catch(err => console.error(err));
  };

  // Edit product
  const handleEditProduct = (id) => {
    const product = products.find(p => p.id === id);
    setEditingProductId(id);
    setNewProduct({
      title: product.title,
      price: product.price,
      description: product.description,
      category: product.category
    });
  };

  const handleUpdateProduct = () => {
    axios.put(`https://fakestoreapi.com/products/${editingProductId}`, newProduct)
      .then(res => {
        setProducts(products.map(p => p.id === editingProductId ? res.data : p));
        setEditingProductId(null);
        setNewProduct({ title: '', price: '', description: '', category: '' });
      })
      .catch(err => console.error(err));
  };

  // Delete product
  const handleDeleteProduct = (id) => {
    axios.delete(`https://fakestoreapi.com/products/${id}`)
      .then(() => {
        setProducts(products.filter(p => p.id !== id));
      })
      .catch(err => console.error(err));
  };

  // Filter products based on search
  const filteredProducts = products.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="App">
      <h1>Product Management Dashboard</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{ marginBottom: '20px', padding: '8px', width: '300px' }}
      />

      {/* Add/Edit Product Form */}
      <div className="product-form">
        <input
          type="text"
          placeholder="Title"
          value={newProduct.title}
          onChange={(e) => setNewProduct({ ...newProduct, title: e.target.value })}
        />
        <input
          type="number"
          placeholder="Price"
          value={newProduct.price}
          onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
        />
        <input
          type="text"
          placeholder="Description"
          value={newProduct.description}
          onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
        />
        <input
          type="text"
          placeholder="Category"
          value={newProduct.category}
          onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
        />
        {editingProductId ? (
          <button onClick={handleUpdateProduct}>Update Product</button>
        ) : (
          <button onClick={handleAddProduct}>Add Product</button>
        )}
      </div>

      {/* Products Table */}
      {loading ? (
        <p>Loading products...</p>
      ) : (
        <table border="1" cellPadding="10" cellSpacing="0">
          <thead>
            <tr>
              <th>Title</th>
              <th>Price</th>
              <th>Category</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map(product => (
              <tr key={product.id}>
                <td>{product.title}</td>
                <td>${product.price}</td>
                <td>{product.category}</td>
                <td>{product.description}</td>
                <td>
                  <button onClick={() => handleEditProduct(product.id)}>Edit</button>
                  <button onClick={() => handleDeleteProduct(product.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default App;
