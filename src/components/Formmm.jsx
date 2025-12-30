import { useState } from "react";

const Formmm = () => {
  const [form, setForm] = useState({ myname: "", age: "" });
  const [datas, setDatas] = useState([]);

  const handlechange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlesubmit = (e) => {
    e.preventDefault();

    const ageNum = Number(form.age);

    const result = ageNum % 2 === 0 ? "Even" : "Odd";

    setDatas([
      ...datas,
      {
        myname: form.myname,
        age: ageNum,
        type: result,
      },
    ]);

    setForm({ myname: "", age: "" });
  };

  return (
    <>
      <form
        onSubmit={handlesubmit}
        className="mt-10 flex flex-col justify-center items-center gap-4"
      >
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Name
          </label>
          <input
            name="myname"
            value={form.myname}
            onChange={handlechange}
            type="text"
            placeholder="Enter your name"
            className="border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Age
          </label>
          <input
            name="age"
            value={form.age}
            onChange={handlechange}
            type="number"
            placeholder="Enter your age"
            className="border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white font-semibold py-2 px-6 rounded-lg hover:bg-blue-700"
        >
          Submit
        </button>
      </form>

      <div className="mt-6 flex flex-col items-center gap-4">
        {datas.map((e, i) => (
          <div
            key={i}
            className="bg-white shadow-md p-4 rounded-lg w-64 text-center"
          >
            <h1 className="font-bold text-lg">{e.myname}</h1>
            <p>Age: {e.age}</p>
            <p className="text-blue-600 font-semibold">
              {e.type} Number
            </p>
          </div>
        ))}
      </div>
    </>
  );
};

export default Formmm;
