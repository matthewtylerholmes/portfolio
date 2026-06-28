import Link from 'next/link';
import ProfileCard from '@/components/ProfileCard';

export default function Home() {
  return (
    <div className="flex flex-col md:flex-row gap-8 w-full">
      <div className="flex-1 space-y-6">
        <div className="inline-flex items-center gap-2 bg-green-100 text-green-500 px-4 py-1 rounded-full text-sm font-medium border border-green-200 animate-pulse">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
          Available for new opportunities
        </div>
        <h1 className="text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-tight bg-gradient-to-r from-blue-300 to-green-500 text-transparent bg-clip-text">
          Matthew Tyler Holmes
        </h1>
        <p className="text-xl text-green-300">
          Programmer, Security Professional, and Linux Enthusiast
        </p>
        <p className="text-lg text-gray-300 max-w-xl">
          Cybersecurity professional with a strong technical foundation and a passion for Linux systems and AI. Enthusiastic about continuous learning, problem-solving, and exploring creative outlets such as music.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href="/resume"
            className="flex items-center gap-2 px-5 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
          >
            View My Resume
          </Link>
          <Link
            href="/contact"
            className="flex items-center gap-2 px-5 py-2 bg-gray-200 text-gray-900 rounded-lg shadow hover:bg-gray-300 transition"
          >
            Get In Touch
          </Link>
        </div>
      </div>
      <ProfileCard />
    </div>
  );
}
