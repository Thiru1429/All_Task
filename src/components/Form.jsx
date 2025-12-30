import { useState } from "react";

const Form = () => {
  const [input, setInput] = useState("");
  const [check, setCheck] = useState("");

  const handlingdata = (e) => {
    setInput(e.target.value);
  };

  const checkdata = (e) => {
    e.preventDefault();
    setCheck(input);
  };

  return (
    <>
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <form className="bg-white p-6 rounded-xl shadow-lg w-80 space-y-4">
          
          <h2 className="text-xl font-semibold text-center text-gray-700">
            Simple Form
          </h2>

          <input
            type="text"
            placeholder="Enter something..."
            onChange={handlingdata}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={checkdata}
            className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
          >
            Click
          </button>

          {check && (
            <p className="text-center text-green-600 font-medium">
              You typed: {check}
            </p>
          )}
        </form>
      </div>
    </>
  );
};

export default Form;
