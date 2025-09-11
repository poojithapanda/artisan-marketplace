export default function Navbar() {
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <h1 className="text-2xl font-bold text-gray-800">Artisan</h1>
      <ul className="flex gap-6 text-gray-600">
        <li><a href="#home" className="hover:text-blue-500">Home</a></li>
        <li><a href="#shop" className="hover:text-blue-500">Shop</a></li>
        <li><a href="#about" className="hover:text-blue-500">About</a></li>
        <li><a href="#contact" className="hover:text-blue-500">Contact</a></li>
      </ul>
    </nav>
  );
}
