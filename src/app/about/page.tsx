export default function About() {
  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-300 to-green-500 text-transparent bg-clip-text">
        About Me
      </h1>

      <div className="flex flex-col md:flex-row gap-8 items-start">
        <div className="w-48 h-48 rounded-full bg-gradient-to-tr from-green-500 to-blue-500 flex-shrink-0 flex items-center justify-center text-6xl text-white shadow-lg">
          MH
        </div>
        <div className="space-y-4">
          <p className="text-lg text-gray-300">
            I&apos;m a cybersecurity professional and programmer based in Austin, TX, with a deep passion for Linux systems, AI, and building secure, elegant software.
          </p>
          <p className="text-lg text-gray-300">
            With over 3 years of experience in security operations, SIEM management, and incident response, I&apos;ve helped organizations strengthen their security posture while developing automation tools and detection strategies.
          </p>
          <p className="text-lg text-gray-300">
            Outside of work, I&apos;m an avid Linux enthusiast, AI/ML hobbyist exploring LLMs and prompt engineering, and a musician who believes creativity and technology go hand in hand.
          </p>
          <p className="text-lg text-gray-300">
            I&apos;m always open to new opportunities and collaborations — feel free to reach out!
          </p>
        </div>
      </div>
    </div>
  );
}
