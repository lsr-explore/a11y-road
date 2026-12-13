'use client';

export const PrintPageButton = () => {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="requires-js min-h-11 rounded-md border border-gray-500 px-3 text-sm font-medium hover:bg-gray-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 dark:hover:bg-gray-800 dark:focus-visible:outline-teal-300 print:hidden"
    >
      Print this page
    </button>
  );
};
