import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '@/lib/supabase';
import { toast } from 'sonner';
import type { Database } from '../types/supabase';

type Tables = Database['public']['Tables']
type Product = Tables['products']['Row']
type InsertProduct = Tables['products']['Insert']
type UpdateProduct = Tables['products']['Update']

interface Category {
  id: string;
  name: string;
}

interface Transaction {
  id: string;
  items: any[];
  total: number;
  date: Date;
  paymentMethod?: string;
}

interface DataContextType {
  products: Product[];
  setProducts: (products: Product[]) => void;
  addProduct: (product: InsertProduct) => Promise<void>;
  updateProduct: (id: string, product: UpdateProduct) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
  categories: Category[];
  setCategories: (categories: Category[]) => void;
  addCategory: (category: Category) => void;
  transactions: Transaction[];
  setTransactions: (transactions: Transaction[]) => void;
  addTransaction: (transaction: Transaction) => void;
  isLoading: boolean;
  setIsLoading: (loading: boolean) => void;
  refreshProducts: () => Promise<void>;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([
    { id: '1', name: 'Elektronik' },
    { id: '2', name: 'Makanan' },
    { id: '3', name: 'Minuman' },
    { id: '4', name: 'Pakaian' },
    { id: '5', name: 'Alat Tulis' },
  ]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  // Load products from Supabase on mount
  useEffect(() => {
    refreshProducts();
  }, []);

  const refreshProducts = async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      if (data) {
        setProducts(data as Product[]);
      }
    } catch (error: any) {
      console.error('Error loading products:', error);
      toast.error('Gagal memuat produk: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const addProduct = async (productData: InsertProduct) => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('products')
        .insert([productData])
        .select()
        .single();

      if (error) throw error;

      if (data) {
        setProducts(prev => [data as Product, ...prev]);
      }
    } catch (error: any) {
      console.error('Error adding product:', error);
      toast.error('Gagal menambahkan produk: ' + error.message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const updateProduct = async (id: string, updatedProduct: Partial<Product>) => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('products')
        .update(updatedProduct)
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;

      if (data) {
        setProducts(prev =>
          prev.map(product =>
            product.id === id ? (data as Product) : product
          )
        );
      }
    } catch (error: any) {
      console.error('Error updating product:', error);
      toast.error('Gagal memperbarui produk: ' + error.message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const deleteProduct = async (id: string) => {
    try {
      setIsLoading(true);
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

      if (error) throw error;

      setProducts(prev => prev.filter(product => product.id !== id));
    } catch (error: any) {
      console.error('Error deleting product:', error);
      toast.error('Gagal menghapus produk: ' + error.message);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const addCategory = (category: Category) => {
    setCategories(prev => [...prev, category]);
  };

  const addTransaction = (transaction: Transaction) => {
    setTransactions(prev => [...prev, transaction]);
  };

  const value: DataContextType = {
    products,
    setProducts,
    addProduct,
    updateProduct,
    deleteProduct,
    categories,
    setCategories,
    addCategory,
    transactions,
    setTransactions,
    addTransaction,
    isLoading,
    setIsLoading,
    refreshProducts,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}