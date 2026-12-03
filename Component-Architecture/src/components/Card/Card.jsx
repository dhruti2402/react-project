const Card = ({ title, children }) => {
  return (
    <div className="w-72 rounded-xl border border-gray-200 bg-white p-5 shadow-md">

      <h2 className="mb-3 text-xl font-bold text-gray-800">
        {title}
      </h2>

      {children}

    </div>
  );
}

export default Card;