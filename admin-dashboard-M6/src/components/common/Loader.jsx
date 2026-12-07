
const Loader = () => {
  return (
    <div className="flex min-h-[300px] flex-col items-center justify-center gap-4">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-300 border-t-blue-600"></div>

      <h3 className="text-lg font-semibold text-gray-700">
        Loading...
      </h3>
    </div>
  );
}

export default Loader;
