
import { useSelector, useDispatch } from "react-redux";

import { increment, decrement, reset } from "../features/counter/counterSlice";
const ReduxCounter = () => {
  
  const count = useSelector((state) => state.counter.count);

  
  const dispatch = useDispatch();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">

      <div className="bg-white p-10 rounded-2xl shadow-lg text-center w-80">

        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Redux Counter
        </h1>

        <h2 className="text-5xl font-bold text-blue-600 mb-8">
          {count}
        </h2>

        <div className="flex gap-3 justify-center">

          <button
            onClick={() => dispatch(increment())}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg"
          >
            +
          </button>

          <button
            onClick={() => dispatch(decrement())}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            -
          </button>

          <button
            onClick={() => dispatch(reset())}
            className="bg-gray-700 hover:bg-gray-800 text-white px-4 py-2 rounded-lg"
          >
            Reset
          </button>

        </div>

      </div>

    </div>
  );
}

export default ReduxCounter;
