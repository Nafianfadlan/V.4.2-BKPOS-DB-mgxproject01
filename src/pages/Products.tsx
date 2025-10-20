import React, { useState } from 'react';
import { toast } from 'sonner';
import { useData } from '@/contexts/DataContext';

interface ProductType {
  id: string;
  name: string;
  price: number;
  category_id: string;
  description: string | null;
  stock: number;
  image_url: string | null;
}

export default function Products() {
  const { products = [], addProduct, updateProduct, deleteProduct } = useData();
  const [isLoading, setIsLoading] = useState(false);
  const [editingProduct, setEditingProduct] = useState<ProductType | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    category_id: '',
    description: '',
    stock: '0',
    image_url: null as string | null
  });

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      category_id: '',
      description: '',
      stock: '0',
      image_url: null
    });
    setEditingProduct(null);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.price || !formData.category_id) {
      toast.error('Please fill in all required fields');
      return;
    }

    try {
      setIsLoading(true);
      const productData = {
        name: formData.name,
        price: Number(formData.price),
        category_id: formData.category_id,
        description: formData.description || null,
        stock: Number(formData.stock) || 0,
        image_url: formData.image_url
      };

      if (editingProduct) {
        await updateProduct(editingProduct.id, productData);
        toast.success('Product updated successfully');
      } else {
        await addProduct(productData);
        toast.success('Product added successfully');
      }

      resetForm();
    } catch (error) {
      toast.error('Error: ' + (error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setIsLoading(true);
      await deleteProduct(id);
      toast.success('Product deleted successfully');
    } catch (error) {
      toast.error('Error: ' + (error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      <div className="grid gap-4">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium">Name</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
              required
            />
          </div>
          
          <div>
            <label htmlFor="price" className="block text-sm font-medium">Price</label>
            <input
              type="number"
              id="price"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
              required
            />
          </div>

          <div>
            <label htmlFor="category_id" className="block text-sm font-medium">Category</label>
            <input
              type="text"
              id="category_id"
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
              required
            />
          </div>

          <div>
            <label htmlFor="stock" className="block text-sm font-medium">Stock</label>
            <input
              type="number"
              id="stock"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 disabled:bg-blue-300"
          >
            {isLoading ? 'Saving...' : editingProduct ? 'Update Product' : 'Add Product'}
          </button>
        </form>

        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4">Product List</h2>
          <div className="grid gap-4">
            {products.map((product) => (
              <div key={product.id} className="border p-4 rounded">
                <h3 className="font-bold">{product.name}</h3>
                <p>Price: ${product.price}</p>
                <p>Stock: {product.stock}</p>
                <div className="mt-2 space-x-2">
                  <button
                    onClick={() => {
                      setEditingProduct(product);
                      setFormData({
                        name: product.name,
                        price: product.price.toString(),
                        category_id: product.category_id,
                        description: product.description || '',
                        stock: product.stock.toString(),
                        image_url: product.image_url
                      });
                    }}
                    className="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

      if (editingProduct) {
        await updateProduct(editingProduct.id, productData);
        toast.success('Product updated successfully');
      } else {
        await addProduct(productData);
        toast.success('Product added successfully');
      }
      
      resetForm();
    } catch (error) {
      toast.error('Error saving product: ' + (error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      setIsLoading(true);
      await deleteProduct(id);
      toast.success('Product deleted successfully');
    } catch (error) {
      toast.error('Error deleting product: ' + (error as Error).message);
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      category_id: '',
      description: '',
      stock: '0',
      image_url: null
    });
    setEditingProduct(null);
  };

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Products</h1>
      {/* Add your form and product list UI here */}
    </div>
  );
    name: formData.name,
    sku: formData.sku,
    price: parseFloat(formData.price),
    category: formData.category,
    description: formData.description,
    stock: parseInt(formData.stock) || 0,
    warehouse_stock: parseInt(formData.warehouse_stock) || 0
  };

  try {
    if (editingProduct) {
      await updateProduct(editingProduct.id, productData);
      toast.success('Produk berhasil diperbarui');
    } else {
      await addProduct(productData);
      toast.success('Produk berhasil ditambahkan');
    }

    setIsDialogOpen(false);
    resetForm();
  } catch (error) {
    // Error sudah ditangani di DataContext
  }
};

// Ganti fungsi handleDeleteClick
const handleDeleteClick = async (productId: string) => {
  if (window.confirm('Apakah Anda yakin ingin menghapus produk ini?')) {
    try {
      await deleteProduct(productId);
      toast.success('Produk berhasil dihapus');
    } catch (error) {
      // Error sudah ditangani di DataContext
    }
  }
};