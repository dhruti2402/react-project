
const ProductList = ({ products }) => {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200 bg-white">
      <table className="w-full text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="px-5 py-3">Product Name</th>
            <th className="px-5 py-3">Price</th>
            <th className="px-5 py-3">Category</th>
            <th className="px-5 py-3">Stock</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => (
            <tr
              key={product.id}
              className="border-t border-gray-200"
            >
              <td className="px-5 py-3">{product.name}</td>
              <td className="px-5 py-3">₹{product.price}</td>
              <td className="px-5 py-3">{product.category}</td>
              <td className="px-5 py-3">{product.stock}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;
