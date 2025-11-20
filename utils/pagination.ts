export const getVisiblePages = (totalPages: number, currentPage: number, maxVisiblePages: number) => {
    const pages: number[] = [];
    
    if (totalPages <= maxVisiblePages) {
        for (let i = 1; i <= totalPages; i++) {
            pages.push(i);
        }
    } else {
        const halfVisible = Math.floor(maxVisiblePages / 2);
        let start = Math.max(1, currentPage - halfVisible);
        let end = Math.min(totalPages, start + maxVisiblePages - 1);
      
        if (end === totalPages) {
            start = Math.max(1, end - maxVisiblePages + 1);
        }
      
        for (let i = start; i <= end; i++) {
            pages.push(i);
        }
    }
    
    return pages;
};