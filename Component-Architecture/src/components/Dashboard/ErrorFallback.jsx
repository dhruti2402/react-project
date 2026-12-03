const ErrorFallback = ({ error }) => {
  return (
    <div className="rounded-lg bg-red-100 p-4 text-red-700">
      <h2 className="font-bold">Widget Error!</h2>
      <p>{error.message}</p>
    </div>
  );
}

export default ErrorFallback;