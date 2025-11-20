import { Product, ProductsResponse, Category } from '@/types/product';

const API_BASE = 'https://dummyjson.com';

export async function getProducts(params?: {
  q?: string;
  category?: string;
  limit?: number;
  skip?: number;
}): Promise<ProductsResponse> {
  let url: string;
  
  if (params?.q) {
    url = `${API_BASE}/products/search?q=${encodeURIComponent(params.q)}`;
  } else if (params?.category) {
    url = `${API_BASE}/products/category/${encodeURIComponent(params.category)}`;
  } else {
    url = `${API_BASE}/products`;
  }
  
  const urlObj = new URL(url);
  
  if (params?.limit) {
    urlObj.searchParams.set('limit', params.limit.toString());
  }
  
  if (params?.skip) {
    urlObj.searchParams.set('skip', params.skip.toString());
  }

  const response = await fetch(urlObj.toString());
  
  if (!response.ok) {
    throw new Error(`Failed to fetch products: ${response.statusText}`);
  }

  return response.json();
}

export async function getProduct(id: string): Promise<Product | null> {
  try {
    const response = await fetch(`${API_BASE}/products/${id}`);
    
    if (!response.ok) {
      return null;
    }

    return response.json();
  } catch {
    return null;
  }
}

export async function getCategories(): Promise<Category[]> {
  const response = await fetch(`${API_BASE}/products/categories`);
  
  if (!response.ok) {
    throw new Error(`Failed to fetch categories: ${response.statusText}`);
  }

  return response.json();
}