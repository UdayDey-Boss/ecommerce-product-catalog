function SkeletonCard() {
  return (
    <div className="flex animate-pulse flex-col overflow-hidden rounded-lg border border-gray-200 bg-white">
      <div className="aspect-square w-full bg-gray-200"></div>
      <div className="flex flex-col gap-3 p-3">
        <div className="h-3 w-1/3 rounded bg-gray-200"></div>
        <div className="h-4 w-full rounded bg-gray-200"></div>
        <div className="h-4 w-2/3 rounded bg-gray-200"></div>
        <div className="h-6 w-1/3 rounded bg-gray-200"></div>
      </div>
    </div>
  );
}

export default SkeletonCard;
