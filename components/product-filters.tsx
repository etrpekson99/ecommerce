'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useState } from 'react';

import { Category } from '@/types/product';

interface ProductFiltersProps {
  categories: Category[];
}

const sortOptions = [
  { label: 'Default', value: '-' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Rating: High to Low', value: 'rating-desc' },
  { label: 'Rating: Low to High', value: 'rating-asc' },
  { label: 'Name: A to Z', value: 'title-asc' },
  { label: 'Name: Z to A', value: 'title-desc' },
];

export default function ProductFilters({ categories }: ProductFiltersProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [sortBy, setSortBy] = useState(searchParams.get('sortBy') || '');
  const [order, setOrder] = useState(searchParams.get('order') || 'asc');

  const updateURL = (params: Record<string, string>) => {
    const newSearchParams = new URLSearchParams(searchParams);
    
    newSearchParams.delete('page');
    
    Object.entries(params).forEach(([key, value]) => {
      if (value) {
        newSearchParams.set(key, value);
      } else {
        newSearchParams.delete(key);
      }
    });

    const queryString = newSearchParams.toString();
    const url = queryString ? `/?${queryString}` : '/';
    router.push(url);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateURL({ q: search, category, sortBy, order });
  };

  const handleCategoryChange = (newCategory: string) => {
    setCategory(newCategory);
    updateURL({ q: search, category: newCategory, sortBy, order });
  };

  const handleSortChange = (newSortBy: string, newOrder: string) => {
    setSortBy(newSortBy);
    setOrder(newOrder);
    updateURL({ q: search, category, sortBy: newSortBy, order: newOrder });
  };

  const handleClearFilters = () => {
    setSearch('');
    setCategory('');
    setSortBy('');
    setOrder('asc');
    router.push('/');
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow mb-6">
      <form onSubmit={handleSearchSubmit} className="mb-4">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
          />
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer"
          >
            Search
          </button>
        </div>
      </form>

      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Category:</label>
          <select
            value={category}
            onChange={(e) => handleCategoryChange(e.target.value)}
            className="px-3 py-1 border border-gray-300 rounded text-sm"
          >
            <option value="">All Categories</option>
            {categories.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm font-medium">Sort by:</label>
          <select
            value={`${sortBy}-${order}`}
            onChange={(e) => {
              const [newSortBy, newOrder] = e.target.value.split('-');
              handleSortChange(newSortBy, newOrder);
            }}
            className="px-3 py-1 border border-gray-300 rounded text-sm"
          >
            {sortOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleClearFilters}
          className="px-4 py-1 text-sm border border-gray-300 rounded hover:bg-gray-50 transition-colors cursor-pointer"
        >
          Clear Filters
        </button>
      </div>
    </div>
  );
}