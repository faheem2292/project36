import React from "react";

const PortfolioPage = () => {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-800">
      {/* Navbar */}
      <nav className="flex justify-center items-center px-8 py-4 shadow">
        <h1 className="text-2xl font-bold text-blue-600">MyPortfolio</h1>
      </nav>

      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center text-center py-16 px-6">
        <img
          src="cccc.jpg"
          alt="Profile"
          className="w-40 h-40 rounded-full shadow-lg mb-6 object-cover"
        />
        <h2 className="text-4xl font-bold mb-2">John Doe</h2>
        <p className="text-gray-600 mb-6">
          Frontend Developer | Designer | Tech Enthusiast
        </p>
        <button className="px-6 py-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition">
          View My Work
        </button>
      </section>
    </main>
  );
};

export default PortfolioPage;
