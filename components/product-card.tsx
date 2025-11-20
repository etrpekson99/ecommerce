import Image from 'next/image';
import Link from 'next/link';
import { useMemo } from 'react';
import { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discountedPrice = useMemo(() => 
    product.price * (1 - product.discountPercentage / 100), 
  [product.price, product.discountPercentage]);

  return (
    <Link href={`/products/${product.id}`} className="group">
      <div className="bg-white border border-gray-200 rounded-lg shadow hover:shadow-lg transition-shadow duration-200 overflow-hidden">
        <div className="relative aspect-square">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {product.discountPercentage > 0 && (
            <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
              -{Math.round(product.discountPercentage)}%
            </div>
          )}
        </div>
        <div className="p-4">
          <h3 className="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-blue-600">
            {product.title}
          </h3>
          <p className="text-sm mb-2 line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              {product.discountPercentage > 0 && (
                <span className="line-through text-sm">
                  ${product.price.toFixed(2)}
                </span>
              )}
              <span className="text-2xl font-bold text-green-600">
                ${discountedPrice.toFixed(2)}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-yellow-400">★</span>
              <span className="text-sm">{product.rating}</span>
            </div>
          </div>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span className="bg-gray-100 px-2 py-1 rounded">
              {product.category}
            </span>
            <span className={product.stock > 0 ? 'text-green-600' : 'text-red-600'}>
              {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}