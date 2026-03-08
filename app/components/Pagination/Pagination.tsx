import Link from "next/link";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}

export default function Pagination({ currentPage, totalPages }: PaginationProps) {
  if (totalPages <= 1) return null;

  const hasPrev = currentPage > 1;
  const hasNext = currentPage < totalPages;

  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="mt-12 flex items-center justify-center gap-2">
      {/* Previous */}
      {hasPrev ? (
        <Link
          href={`?page=${currentPage - 1}`}
          className="flex items-center gap-1 px-4 py-2 rounded-lg bg-white border border-nordic-dark/10 text-nordic-dark text-sm font-medium hover:border-mosque hover:text-mosque transition-all hover:shadow-md"
        >
          <span className="material-icons text-sm">arrow_back</span>
          Previous
        </Link>
      ) : (
        <span className="flex items-center gap-1 px-4 py-2 rounded-lg bg-white border border-nordic-dark/5 text-nordic-dark/30 text-sm font-medium cursor-not-allowed">
          <span className="material-icons text-sm">arrow_back</span>
          Previous
        </span>
      )}

      {/* Page numbers */}
      <div className="flex items-center gap-1">
        {pageNumbers.map((page) => {
          const isActive = page === currentPage;
          return isActive ? (
            <span
              key={page}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-mosque text-white text-sm font-medium shadow-lg shadow-mosque/20"
            >
              {page}
            </span>
          ) : (
            <Link
              key={page}
              href={`?page=${page}`}
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-white border border-nordic-dark/10 text-nordic-dark text-sm font-medium hover:border-mosque hover:text-mosque transition-all"
            >
              {page}
            </Link>
          );
        })}
      </div>

      {/* Next */}
      {hasNext ? (
        <Link
          href={`?page=${currentPage + 1}`}
          className="flex items-center gap-1 px-4 py-2 rounded-lg bg-white border border-nordic-dark/10 text-nordic-dark text-sm font-medium hover:border-mosque hover:text-mosque transition-all hover:shadow-md"
        >
          Next
          <span className="material-icons text-sm">arrow_forward</span>
        </Link>
      ) : (
        <span className="flex items-center gap-1 px-4 py-2 rounded-lg bg-white border border-nordic-dark/5 text-nordic-dark/30 text-sm font-medium cursor-not-allowed">
          Next
          <span className="material-icons text-sm">arrow_forward</span>
        </span>
      )}
    </div>
  );
}
