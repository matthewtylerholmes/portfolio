import Link from 'next/link';

const skills = [
  { title: 'SIEM / IDS', items: 'Splunk, Wazuh, Elastic Stack, Microsoft Sentinel' },
  { title: 'EDR', items: 'SentinelOne, Microsoft Defender for Endpoint, CrowdStrike' },
  { title: 'Programming', items: 'Python, TypeScript, JavaScript, Bash, Go' },
  { title: 'Cloud Security', items: 'AWS, Azure, GCP security best practices' },
  { title: 'Linux Administration', items: 'Ubuntu, Debian, RHEL, Arch Linux' },
  { title: 'Networking', items: 'Cisco, pfSense, WireGuard, DNS, Firewalls' },
  { title: 'AI / ML', items: 'LLMs, NLP, PyTorch, TensorFlow, Prompt Engineering' },
  { title: 'Security Tools', items: 'Nmap, Wireshark, Metasploit, Burp Suite' },
];

const experience = [
  {
    title: 'Senior Security Analyst',
    company: 'CyberSecure Inc.',
    period: 'Jan 2023 – Present',
    description:
      'Lead security operations, SIEM management, incident response, and client consulting. Specialize in Linux security, threat detection, and automation.',
  },
  {
    title: 'Security Analyst',
    company: 'TechGuard Solutions',
    period: 'Jun 2021 – Dec 2022',
    description:
      'Monitored and analyzed security events, developed detection rules, and assisted with incident response. Managed SIEM platforms and EDR solutions.',
  },
  {
    title: 'IT Support Specialist',
    company: 'National IT Services',
    period: '2019 – 2021',
    description:
      'Provided technical support, system administration, and network troubleshooting. Maintained Linux servers and assisted with security audits.',
  },
];

export default function Resume() {
  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-300 to-green-500 text-transparent bg-clip-text">
            Matthew Tyler Holmes
          </h1>
          <p className="text-green-300 mt-1">
            Programmer, Security Professional, Linux Enthusiast, AI Enthusiast
          </p>
        </div>
        <div className="flex gap-4 text-sm">
          <a href="mailto:matthew@example.com" className="text-blue-400 hover:underline">
            Email
          </a>
          <a
            href="https://github.com/matthewtylerholmes"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/matthewtylerholmes"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline"
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div>
        <Link
          href="#"
          className="inline-flex items-center gap-2 px-5 py-2 bg-blue-500 text-white rounded-lg shadow hover:bg-blue-600 transition"
        >
          Download Resume
        </Link>
      </div>

      <section>
        <h2 className="text-2xl font-bold text-white border-b border-white/20 pb-2 mb-4">Experience</h2>
        {experience.map((job) => (
          <div key={job.title} className="mb-6">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
              <h3 className="text-xl font-semibold text-white">{job.title}</h3>
              <span className="text-gray-400 text-sm">{job.period}</span>
            </div>
            <p className="text-gray-400">{job.company}</p>
            <p className="text-gray-300 mt-2">{job.description}</p>
          </div>
        ))}
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white border-b border-white/20 pb-2 mb-4">Skills</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {skills.map((skill) => (
            <div key={skill.title} className="bg-white/5 rounded-lg p-4 border border-white/10">
              <h3 className="text-green-300 font-semibold">{skill.title}</h3>
              <p className="text-gray-400 text-sm mt-1">{skill.items}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold text-white border-b border-white/20 pb-2 mb-4">Education</h2>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-4">
          <div>
            <h3 className="text-xl font-semibold text-white">B.S. Computer Science</h3>
            <p className="text-gray-400">University of Texas at Austin</p>
          </div>
          <span className="text-gray-400 text-sm">2021</span>
        </div>
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start">
          <div>
            <h3 className="text-xl font-semibold text-white">Cybersecurity Bootcamp</h3>
            <p className="text-gray-400">UT Austin Cybersecurity Program</p>
          </div>
          <span className="text-gray-400 text-sm">2020</span>
        </div>
      </section>
    </div>
  );
}
