import React from "react";

const books = [
  {
    id: 1,
    title: "Wings of Fire",
    author: "A. P. J. Abdul Kalam",
    price: "₹350",
    image: "/books/book1.jpg",
  },
  {
    id: 2,
    title: "My Life's Journey",
    author: "Jankidevi Bajaj",
    price: "₹400",
    image: "/books/book2.jpg",
  },
  {
    id: 3,
    title: "The Diary of a Young Girl",
    author: "Anne Frank",
    price: "₹300",
    image: "/books/book3.jpg",
  },
];

function Catalogue() {
  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-10 text-gray-800">
        📚 Book Catalogue
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {books.map((book) => (
          <div
            key={book.id}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition p-6 flex flex-col items-center"
          >
            <img
              src={book.image}
              alt={book.title}
              className="h-72 w-full object-contain rounded-md mb-4 bg-gray-100"
            />
            <h2 className="text-xl font-semibold text-gray-900 text-center">
              {book.title}
            </h2>
            <p className="text-gray-600 text-center">by {book.author}</p>
            <p className="text-lg font-bold mt-2 text-gray-800">{book.price}</p>
            <button className="mt-4 w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
              Buy Now
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Catalogue;
