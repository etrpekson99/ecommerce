import { Product } from '@/types/product';

export function sortProducts(products: Product[], sortBy?: string, order?: string): Product[] {
    if (!sortBy || !order) return products;
  
    return [...products].sort((a, b) => {
        let aValue: number | string;
        let bValue: number | string;
  
        switch (sortBy) {
            case 'price':
                aValue = a.price * (1 - a.discountPercentage / 100);
                bValue = b.price * (1 - b.discountPercentage / 100);
                break;
            case 'rating':
                aValue = a.rating;
                bValue = b.rating;
                break;
            case 'title':
                aValue = a.title.toLowerCase();
                bValue = b.title.toLowerCase();
                break;
            default:
                return 0;
        }
  
        if (order === 'desc') {
            return aValue < bValue ? 1 : aValue > bValue ? -1 : 0;
        }  else {
            return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
        }
    });
}