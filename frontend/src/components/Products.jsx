const products = [
  { id: 1, name: "Handmade Pottery", price: "$45", image: "https://via.placeholder.com/150" },
  { id: 2, name: "Knitted Scarf", price: "$25", image: "https://via.placeholder.com/150" },
  { id: 3, name: "Wooden Jewelry Box", price: "$60", image: "https://via.placeholder.com/150" },
];

export default function Products() {
  return (
    <section id="shop" className="p-10 bg-gray-50">
      <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Featured Products</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {products.map((p) => (
          <div key={p.id} className="bg-white shadow-md rounded-lg overflow-hidden">
            <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-semibold text-lg">{p.name}</h3>
              <p className="text-gray-600">{p.price}</p>
              <button className="mt-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
