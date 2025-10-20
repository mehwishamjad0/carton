"use client";
import React from "react";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-100 to-blue-200 flex flex-col items-center justify-center text-center px-4">
      {/* Heading */}
      <h1 className="text-5xl font-bold text-blue-900 mb-4">
        Welcome to <span className="text-blue-600">Cartoon Coder</span> 💻
      </h1>

      {/* Description */}
      <p className="text-gray-700 text-lg max-w-xl mb-8">
        A cute blue-themed world where creativity meets coding.  
        Explore, learn, and have fun with your favorite cartoon coder! 💙
      </p>

      {/* Cartoon Coder Girl Image */}
      <img
        src="/coder-girl.png"
        alt="Cartoon Coder Girl"
        className="w-72 rounded-2xl shadow-lg hover:scale-105 transition-transform duration-300"
      />

      {/* Footer */}
      <footer className="mt-12 text-gray-700">
        © 2025 Cartoon Coder | Made with 💙 by Mehwish
      </footer>
    </main>
  );
}
