// src/app/about/page.tsx
export default function AboutPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-bold text-green-700">About This Project</h2>
      <p className="text-gray-700">
        This project highlights the importance of understanding climate change
        and spreading awareness globally. The goal is to educate and inspire
        people to take action for a sustainable future.
      </p>
      <ul className="list-disc pl-6 text-gray-700">
        <li>Rising global temperatures</li>
        <li>Melting ice caps</li>
        <li>Deforestation</li>
        <li>Renewable energy solutions</li>
      </ul>
    </div>
  );
}
