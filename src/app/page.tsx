 export default function Home() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-10 text-gray-200 bg-gradient-to-b from-slate-900 to-slate-800 min-h-screen">
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-xl overflow-hidden border border-white/10">
            <img src="/placeholder.jpg" alt="Nabila Mumtaz" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">Nabila Mumtaz</h1>
            <p className="text-sm text-slate-400">
              Honest · Intelligent · Professional — AI/Developer/Creator
            </p>
          </div>
        </div>
        <nav className="flex gap-4 text-slate-400">
          <a href="#home" className="hover:text-white">Home</a>
          <a href="#about" className="hover:text-white">About</a>
          <a href="#projects" className="hover:text-white">Projects</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="mt-10 grid lg:grid-cols-3 gap-6">
        {/* Left Side */}
        <section id="home" className="lg:col-span-2 bg-white/5 p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-2">Assalamualaikum — Main Nabila</h2>
          <p className="text-slate-300">
            Ye aapki portfolio website hai jismein aapke tamam social accounts, introduction aur contact details
            diye gaye hain.
          </p>

          {/* Social Links */}
          <div className="flex flex-wrap gap-3 mt-4">
            <a href="https://facebook.com/HN" target="_blank" className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20">
              Facebook — HN
            </a>
            <a href="https://www.tiktok.com/@HN" target="_blank" className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20">
              TikTok — HN
            </a>
            <a href="https://instagram.com/nabilamumtaz" target="_blank" className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20">
              Instagram — nabilamumtaz
            </a>
            <a href="https://www.youtube.com/@nabilamumtaz" target="_blank" className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20">
              YouTube — nabilamumtaz
            </a>
            <a href="https://vercel.com/nabilamumtaz" target="_blank" className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20">
              Vercel — nabilamumtaz
            </a>
          </div>

          {/* Projects */}
          <div id="projects" className="mt-6">
            <h3 className="text-lg font-semibold">Projects / Highlights</h3>
            <ul className="list-disc list-inside text-slate-300">
              <li>Simple portfolio website (this page)</li>
              <li>Next.js responsive landing page</li>
              <li>Designs & small AI projects</li>
            </ul>
          </div>
        </section>

        {/* Right Side */}
        <aside className="flex flex-col gap-6">
          <div id="about" className="bg-white/5 p-6 rounded-xl shadow">
            <h3 className="text-lg font-semibold mb-2">About</h3>
            <p className="text-slate-300">
              Mein Nabila hoon — kaam dil se karti hoon, imaandar aur mehnati. Agar aap mujh se kaam lena chahte
              hain to contact section mein message bhej dein.
            </p>
          </div>

          <div id="contact" className="bg-white/5 p-6 rounded-xl shadow">
            <h3 className="text-lg font-semibold mb-2">Contact</h3>
            <ul className="space-y-2 text-slate-300">
              <li><strong>WhatsApp:</strong> Nabila Mumtaz (number add karna hoga)</li>
              <li><strong>Email:</strong> hello@nabila.example</li>
              <li><strong>Location:</strong> Pakistan</li>
            </ul>
          </div>

          <div className="bg-white/5 p-6 rounded-xl shadow">
            <h3 className="text-lg font-semibold mb-2">Quick actions</h3>
            <a href="#" className="inline-block px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20">
              Send Message
            </a>
          </div>
        </aside>
      </main>

      {/* Footer */}
      <footer className="mt-10 text-center text-slate-500 text-sm">
        © {new Date().getFullYear()} Nabila Mumtaz — All rights reserved
      </footer>
    </div>
  );
}
