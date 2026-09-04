import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#F8F4E8' }}>
      <div className="text-center px-4">
        <h1 className="text-9xl font-bold text-black mb-4">404</h1>
        <h2 className="text-2xl md:text-3xl font-bold text-black mb-4">Page Not Found</h2>
        <p className="text-lg text-gray-700 mb-8 max-w-md mx-auto">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been removed, renamed, or doesn&apos;t exist.
        </p>
        <Link 
          href="/" 
          className="inline-block bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
}
