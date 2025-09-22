import React from "react";
import Image from "next/image";

const Home: React.FC = () => (
  <main className="flex flex-col items-center justify-center min-h-screen px-6 py-20 text-center">
    <h1 className="text-5xl font-bold mb-12 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 bg-clip-text text-transparent">
      Our Destinations
    </h1>

    <div className="flex flex-col md:flex-row gap-10 items-center">
      {/* Card 1 */}
      <div className="max-w-xs">
        <div className="rounded-xl overflow-hidden shadow-lg">
          <Image
            src="/pic1.jpg"
            alt="Destination 1"
            width={300}
            height={200}
            className="object-cover"
          />
        </div>
        <h2 className="text-xl font-semibold mt-4 text-purple-600">Paris</h2>
        <p className="text-gray-600 mt-2 text-sm">
          Experience the charm of the Eiffel Tower and the romantic city vibes.
        </p>
      </div>

      {/* Card 2 */}
      <div className="max-w-xs">
        <div className="rounded-xl overflow-hidden shadow-lg">
          <Image
            src="/pic2.jpg"
            alt="Destination 2"
            width={300}
            height={200}
            className="object-cover"
          />
        </div>
        <h2 className="text-xl font-semibold mt-4 text-purple-600">Tokyo</h2>
        <p className="text-gray-600 mt-2 text-sm">
          Dive into neon lights, modern culture, and traditional temples.
        </p>
      </div>

      {/* Card 3 */}
      <div className="max-w-xs">
        <div className="rounded-xl overflow-hidden shadow-lg">
          <Image
            src="/pic3.jpg"
            alt="Destination 3"
            width={300}
            height={200}
            className="object-cover"
          />
        </div>
        <h2 className="text-xl font-semibold mt-4 text-purple-600">Maldives</h2>
        <p className="text-gray-600 mt-2 text-sm">
          Relax on crystal-clear beaches and enjoy luxury island escapes.
        </p>
      </div>
    </div>
  </main>
);

export default Home;
