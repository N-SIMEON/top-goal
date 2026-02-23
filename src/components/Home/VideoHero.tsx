import Link from "next/link";

// app/components/VideoHero.tsx
export default function VideoHero() {
  return (
    <div className="relative w-full h-[60vh] overflow-hidden rounded-3xl shadow-2xl">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
        src="/intro.mp4"
      />
      <div className="absolute inset-0 bg-black/60 text-primary flex flex-col justify-center items-center px-6">
        <h1 className="text-5xl md:text-6xl font-bold text-primary drop-shadow-lg text-center">
          Welcome to LearnTopGoal
        </h1>
        <p className="mt-4 text-gray-300 text-lg max-w-xl text-center">
          A modern, futuristic platform for the next generation of learners.
        </p>
        <Link
          href="/lessons"
          className="inline-block mt-8 bg-primary px-8 py-3 rounded-full font-semibold text-white shadow-md hover:scale-105 hover:shadow-xl transition-transform duration-300"
        >
          Start Learning
        </Link>
      </div>
    </div>
  );
}
