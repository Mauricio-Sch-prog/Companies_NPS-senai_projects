import Link from "next/link";

export default function Home() {
  return (
    // Set a dark, deep blue background for a modern feel
    // Use min-h-screen to ensure it takes up the full viewport height
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-8">
      <header className="text-center mb-12">
        <h1 className="text-6xl font-extrabold tracking-tight text-blue-400 sm:text-7xl">
          Welcome to <span className="text-white">
            <span className="text-blue-700">N</span>
            <span className="text-green-600">P</span>
            <span className="text-neutral-500">S </span>
             Senai</span>
        </h1>
        <p className="mt-4 text-xl text-gray-400 max-w-2xl">
          The best way to understand and improve your customer satisfaction.
        </p>
      </header>
      
      <main className="flex flex-col items-center gap-8">
        {/* Call-to-Action Link/Button */}
        <Link href={"/nps"} passHref>
          <button
            // Primary button styling: vibrant blue, rounded, large, with shadow and hover effects
            className="px-10 py-4 text-xl font-semibold rounded-full bg-green-600 text-white shadow-lg 
                       hover:bg-blue-700 transition duration-300 ease-in-out transform hover:scale-105 
                       focus:outline-none focus:ring-4 focus:ring-blue-500 focus:ring-opacity-50"
          >
            🚀 Get Started
          </button>
        </Link>
        
        {/* Optional: Add a small instruction or secondary link */}
        <p className="text-sm text-gray-500 mt-4">
          Click above to begin your NPS calculation.
        </p>
      </main>
      
      {/* Footer can be minimal, anchored to the bottom */}
      <footer className="absolute bottom-4 text-xs text-gray-600">
        &copy; {new Date().getFullYear()} Your App Name. All rights reserved.
      </footer>
    </div>
  );
}