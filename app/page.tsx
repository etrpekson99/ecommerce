import { Suspense } from 'react';
import { getProducts, getCategories } from '@/api/products';
import ProductCard from '@/components/product-card';
import ProductFilters from '@/components/product-filters';
import Pagination from '@/components/pagination';
import PerPageSelector from '@/components/per-page-selector';
import { sortProducts } from '@/utils/sort';

interface HomeProps {
  searchParams: Promise<{
    q?: string;
    category?: string;
    sortBy?: 'price' | 'rating' | 'title';
    order?: 'asc' | 'desc';
    page?: string;
    perPage?: string;
  }>;
}

const DEFAULT_ITEMS_PER_PAGE = 12;

export default async function Home({ searchParams }: HomeProps) {
  const resolvedSearchParams = await searchParams;
  
  const itemsPerPage = parseInt(resolvedSearchParams.perPage || DEFAULT_ITEMS_PER_PAGE.toString(), 10);
  const currentPage = parseInt(resolvedSearchParams.page || '1', 10);
  const skip = (currentPage - 1) * itemsPerPage;
  
  const [productsData, categories] = await Promise.all([
    getProducts({
      q: resolvedSearchParams.q,
      category: resolvedSearchParams.category,
      limit: itemsPerPage,
      skip: skip,
    }),
    getCategories(),
  ]);

  const sortedProducts = sortProducts(
    productsData.products,
    resolvedSearchParams.sortBy,
    resolvedSearchParams.order
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold mb-2">
            Mini Commerce Store
          </h1>
        </header>

        <Suspense fallback={<div>Loading filters...</div>}>
          <ProductFilters categories={categories} />
        </Suspense>

        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-gray-600">
              {resolvedSearchParams.q && (
                <span>
                  Search results for &ldquo;<span className="font-medium">{resolvedSearchParams.q}</span>&rdquo;
                </span>
              )}
              {resolvedSearchParams.category && (
                <span className={resolvedSearchParams.q ? 'ml-2' : ''}>
                  {resolvedSearchParams.q ? 'in' : 'Category:'} <span className="font-medium">{resolvedSearchParams.category}</span>
                </span>
              )}
              {!resolvedSearchParams.q && !resolvedSearchParams.category && (
                <span>All Products</span>
              )}
            </p>
          </div>
          <PerPageSelector currentPerPage={itemsPerPage} />
        </div>

        {sortedProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            <Pagination
              currentPage={currentPage}
              totalItems={productsData.total}
              itemsPerPage={itemsPerPage}
            />
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-lg">No products found</p>
            <p>Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
