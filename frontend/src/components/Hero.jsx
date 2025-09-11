export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-100 to-blue-200 h-[80vh] flex flex-col justify-center items-center text-center px-6">
      <h2 className="text-4xl md:text-6xl font-extrabold text-gray-800 mb-6">
        Discover Unique Handmade Treasures
      </h2>
      <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl">
        Support artisans and shop one-of-a-kind creations crafted with passion.
      </p>
      <a
        href="#shop"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg shadow-md hover:bg-blue-700 transition"
      >
        Shop Now
      </a>
    </section>
  );
}
