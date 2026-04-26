import Link from 'next/link';
import React from 'react';

const NotFound = () => {
  return (
    <div>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-4">

        <h1 className="text-8xl font-extrabold text-blue-500">404</h1>

        <h2 className="text-2xl md:text-3xl font-semibold mt-4">
          Page Not Found
        </h2>

        <p className="text-gray-400 mt-2 text-center max-w-md">
          Sorry, the page you are looking for does not exist or has been moved.
        </p>

        <Link
          href={'/'}
          className="mt-6 px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg text-white font-medium transition duration-300"
        >
          Go Back Home
        </Link>

      </div>
    </div>
  );
};

export default NotFound;