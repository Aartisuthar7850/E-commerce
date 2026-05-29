import UseApi from "./UseApi";

const Home = () => {
  const { data } = UseApi(
    "https://dummyjson.com/products"
  );

  console.log(data);

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-5">
        This is Home
      </h1>

      <div className="grid grid-cols-3 gap-5">
        {data?.products?.map((item) => (
          <div
            key={item.id}
            className="border p-4 rounded-xl shadow"
          >
            <img
              src={item.thumbnail}
              alt=""
              className="w-full h-40 object-cover rounded"
            />

            <h2 className="font-bold mt-2">
              {item.title}
            </h2>

            <p>${item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;