import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProduct } from '@/api/products';
import ProductReviews from '@/components/product-reviews';

interface ProductPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = await getProduct(id);
  
  if (!product) {
    notFound();
  }

  const discountedPrice = product.price * (1 - product.discountPercentage / 100);

  return (
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <Link 
            href="/" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
          >
            ← Back to Products
          </Link>

          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="p-6">
                <div className="relative aspect-square mb-4">
                  <Image
                    src={product.thumbnail}
                    alt={product.title}
                    fill
                    className="object-cover rounded-lg"
                    priority
                  />
                  {product.discountPercentage > 0 && (
                    <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-lg text-sm font-semibold">
                      -{Math.round(product.discountPercentage)}% OFF
                    </div>
                  )}
                </div>

                {product.images.length > 1 && (
                  <div className="grid grid-cols-4 gap-2">
                    {product.images.slice(0, 4).map((image, index) => (
                      <div key={index} className="relative aspect-square">
                        <Image
                          src={image}
                          alt={`${product.title} ${index + 1}`}
                          fill
                          className="object-cover rounded border hover:border-blue-300 cursor-pointer"
                          sizes="(max-width: 768px) 25vw, 12vw"
                        />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="mb-4">
                  <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded text-sm font-medium mb-2">
                    {product.category}
                  </span>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">
                    {product.title}
                  </h1>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex items-center">
                      <span className="text-yellow-400 text-lg">★</span>
                      <span className="ml-1 font-medium">{product.rating}</span>
                    </div>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-600">{product.reviews.length} reviews</span>
                  </div>
                </div>

                <div className="mb-6">
                  <div className="flex items-center gap-3 mb-2">
                    {product.discountPercentage > 0 && (
                      <span className="text-gray-400 line-through text-xl">
                        ${product.price.toFixed(2)}
                      </span>
                    )}
                    <span className="text-4xl font-bold text-green-600">
                      ${discountedPrice.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-4">
                    {product.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
                  <div>
                    <span className="font-medium text-gray-700">Brand:</span>
                    <span className="ml-2 font-semibold">{product.brand}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">SKU:</span>
                    <span className="ml-2 font-semibold">{product.sku}</span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Stock:</span>
                    <span className={`ml-2 font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {product.stock > 0 ? `${product.stock} available` : 'Out of stock'}
                    </span>
                  </div>
                  <div>
                    <span className="font-medium text-gray-700">Weight:</span>
                    <span className="ml-2 font-semibold">{product.weight}g</span>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="font-semibold text-lg mb-2">Product Details</h3>
                  <div className="space-y-2 text-sm">
                    <div>
                      <span className="font-medium">Dimensions:</span>
                      <span className="ml-2 font-semibold">
                        {product.dimensions.width} × {product.dimensions.height} × {product.dimensions.depth} cm
                      </span>
                    </div>
                    <div>
                      <span className="font-medium">Warranty:</span>
                      <span className="ml-2 font-semibold">{product.warrantyInformation}</span>
                    </div>
                    <div>
                      <span className="font-medium">Shipping:</span>
                      <span className="ml-2 font-semibold">{product.shippingInformation}</span>
                    </div>
                    <div>
                      <span className="font-medium">Return Policy:</span>
                      <span className="ml-2 font-semibold">{product.returnPolicy}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button 
                    disabled={product.stock === 0}
                    className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                  >
                    {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                  </button>
                </div>
              </div>
            </div>

            <ProductReviews reviews={product.reviews} />
          </div>
        </div>
      </div>
  );
}