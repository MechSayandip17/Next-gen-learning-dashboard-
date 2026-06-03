import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Home | Next-Gen Learning Dashboard",
  description: "Welcome to your AI-powered learning dashboard",
};

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="flex flex-col items-center justify-center min-h-screen">
        <h1 className="text-5xl font-bold text-white mb-4">
          Next-Gen Learning Dashboard
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          Powered by Gemini AI & Next.js
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition duration-200">
          Get Started
        </button>
      </div>
    </main>
  );
}
