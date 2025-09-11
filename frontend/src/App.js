import logo from './logo.svg';
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Products from "./components/Products";
import Footer from "./components/Footer";


import './App.css';


function App() {
  return (
    <div>
      <Navbar />
      <Hero />
      <Products />
      <Footer />
    </div>
  );

  //   <div>
  //     <Navbar />
  //     <div className="text-center p-10">
  //       <h1 className="text-4xl font-bold text-blue-600">
  //         Artisan Marketplace
  //       </h1>
  //       <p className="mt-4 text-lg text-gray-700">
  //         Welcome to Day 2 of the bootcamp 🚀
  //       </p>
  //     </div>
  //   </div>
  // );


}

export default App;
