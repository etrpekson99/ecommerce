'use client';

import { useRouter, useSearchParams } from 'next/navigation';

interface PerPageSelectorProps {
  currentPerPage: number;
}

const perPageOptions = [6, 12, 24, 48];

export default function PerPageSelector({ currentPerPage }: PerPageSelectorProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handlePerPageChange = (newPerPage: number) => {
    const newSearchParams = new URLSearchParams(searchParams);
    
    newSearchParams.delete('page');
    
    if (newPerPage === 12) {
      newSearchParams.delete('perPage');
    } else {
      newSearchParams.set('perPage', newPerPage.toString());
    }

    const queryString = newSearchParams.toString();
    const url = queryString ? `/?${queryString}` : '/';
    router.push(url);
  };

  return (
    <div className="flex items-center gap-2 text-sm">
      <label htmlFor="per-page" className="font-medium">
        Items per page:
      </label>
      <select
        id="per-page"
        value={currentPerPage}
        onChange={(e) => handlePerPageChange(parseInt(e.target.value, 10))}
        className="px-3 py-1 border border-gray-300 rounded text-sm"
      >
        {perPageOptions.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}