export const CardSkeleton = () => {
  return (
    <div className="bg-white rounded-xl shadow border border-gray-100 overflow-hidden flex flex-col h-full animate-pulse">
      <div className="h-48 w-full bg-gray-200"></div>
      <div className="p-5 flex flex-col flex-grow">
        <div className="h-6 bg-gray-200 rounded w-3/4 mb-3"></div>
        <div className="h-5 bg-gray-200 rounded w-1/2 mb-6"></div>
        <div className="mt-auto flex items-center justify-between">
          <div className="h-4 bg-gray-200 rounded w-1/4"></div>
          <div className="h-10 bg-gray-200 rounded-full w-24"></div>
        </div>
      </div>
    </div>
  );
};

export const TableSkeleton = () => {
  return (
    <div className="bg-white rounded-xl shadow border border-gray-100 overflow-hidden animate-pulse mt-6">
      <div className="h-14 bg-gray-100 border-b"></div>
      {[...Array(5)].map((_, i) => (
        <div key={i} className="flex h-16 items-center px-6 border-b border-gray-50">
          <div className="h-4 bg-gray-200 rounded w-8 mr-6"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4 mr-6"></div>
          <div className="h-4 bg-gray-200 rounded w-1/4 mr-6"></div>
          <div className="h-4 bg-gray-200 rounded w-1/6 mr-6"></div>
          <div className="h-8 bg-gray-200 rounded w-20 ml-auto mr-2"></div>
          <div className="h-8 bg-gray-200 rounded w-20"></div>
        </div>
      ))}
    </div>
  );
};
