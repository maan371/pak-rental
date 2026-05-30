import Link from "next/link";

export default function Hero() {
  return (
    <section
      className="h-[90vh] bg-cover bg-center flex items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=80')",
      }}
    >
      <div className="bg-black/60 w-full h-full flex items-center">
        <div className="max-w-7xl mx-auto px-6 text-white">
          <h1 className="text-6xl font-bold leading-tight">
            Find Your Perfect
            <br />
            Rental Car
          </h1>

          <p className="mt-6 text-xl text-gray-300 max-w-2xl">
            Luxury, economy, sports and SUV rentals
            at the best prices.
          </p>

          <Link href="/cars">
            <button className="mt-8 bg-blue-600 px-8 py-4 rounded-xl text-lg hover:bg-blue-700">
              Browse Cars
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}