"use client";
import Link from "next/link";

const sites = [
  {
    title: "Great Wall of China",
    img: "https://picsum.photos/id/1015/600/400",
    desc: "A symbol of Chinese strength and history, stretching over 13,000 miles.",
  },
  {
    title: "Machu Picchu, Peru",
    img: "https://picsum.photos/id/1040/600/400",
    desc: "An ancient Incan citadel located high in the Andes mountains.",
  },
  {
    title: "Pyramids of Giza, Egypt",
    img: "https://picsum.photos/id/1063/600/400",
    desc: "One of the Seven Wonders of the Ancient World, a testament to Egyptian civilization.",
  },
];

export default function SitesPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-10">
      <h2 className="text-4xl font-bold text-center text-green-800 mb-10">
        🌍 UNESCO World Heritage Sites
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {sites.map((site, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >
            <img
              src={site.img}
              alt={site.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-5">
              <h3 className="text-2xl font-semibold text-green-800">
                {site.title}
              </h3>
              <p className="text-gray-600 mt-2">{site.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-10">
        <Link
          href="/"
          className="px-6 py-3 bg-green-800 text-white font-semibold rounded-2xl shadow-md hover:bg-green-900 transition"
        >
          ⬅️ Back to Home
        </Link>
      </div>
    </main>
  );
}
