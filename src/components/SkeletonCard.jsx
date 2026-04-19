// load le jab tak dummy cards

const SkeletonCard = () => {

  return (

    <div className="bg-white rounded-2xl shadow-md overflow-hidden animate-pulse">

      <div className="w-full h-48 bg-gray-200" />

      <div className="p-4 space-y-3">

        <div className="h-4 bg-gray-200 rounded w-3/4" />

        <div className="h-4 bg-gray-200 rounded w-1/2" />

        <div className="flex gap-2 mt-4">

          <div className="h-9 bg-gray-200 rounded-lg flex-1" />

          <div className="h-9 bg-gray-200 rounded-lg flex-1" />

        </div>

      </div>

    </div>

  );
};

export default SkeletonCard;