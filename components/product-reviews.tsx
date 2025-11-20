import { Review } from "@/types/product";

interface ProductReviewsProps {
  reviews: Review[];
}

export default function ProductReviews({ reviews }: ProductReviewsProps) {
  return (
    <>
        {reviews && reviews.length > 0 && (
            <div className="border-t border-solid border-stone-300 p-6">
                <h3 className="font-semibold text-xl mb-4">Customer Reviews</h3>
                <div className="space-y-4">
                    {reviews.slice(0, 3).map((review, index) => (
                    <div key={index} className="p-4 border border-solid border-gray-200 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                            <span className="font-semibold">{review.reviewerName}</span>
                            <div className="flex items-center">
                            <span className="text-yellow-400">★</span>
                            <span className="ml-1 text-sm">{review.rating}</span>
                            </div>
                            <span className="font-medium text-xs text-gray-500">({review.reviewerEmail})</span>
                        </div>
                        <span className="text-sm text-gray-500">
                            {new Date(review.date).toLocaleDateString()}
                        </span>
                        </div>
                        <p className="text-gray-700">{review.comment}</p>
                    </div>
                    ))}
                </div>
            </div>
        )}
    </>
  );
}