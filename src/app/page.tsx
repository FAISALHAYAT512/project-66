// src/app/page.tsx
export default function HomePage() {
  return (
    <section className="text-center space-y-6">
      <h2 className="text-4xl font-bold text-green-700">
        Act Now to Protect Our Planet
      </h2>
      <p className="text-lg text-gray-700 max-w-2xl mx-auto">
        Climate change is one of the greatest challenges of our time.
        Together, through awareness and action, we can make a difference
        for future generations.
      </p>
      <img
        src="https://upload.wikimedia.org/wikipedia/commons/1/1a/Climate_change.jpg"
        alt="Climate Change"
        className="mx-auto rounded-lg shadow-lg w-full max-w-3xl"
      />
    </section>
  );
}
