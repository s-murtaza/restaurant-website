export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-12 border-t border-gray-700/60 bg-transparent text-gray-300">
      <div className="max-w-5xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Left */}
        <div className="text-center sm:text-left space-y-1">
          <p className="font-semibold text-gray-100">
            Good Eats, Karachi
          </p>
          <p className="text-sm">
            123 Clifton Rd, Karachi, Pakistan
          </p>
          <p className="text-sm">
            <a
              href="tel:+923000000000"
              className="hover:text-white transition"
            >
              +92 300 0000000
            </a>
            <span className="mx-2 text-gray-500">•</span>
            <a
              href="mailto:contact@goodeats.example"
              className="hover:text-white transition"
            >
              contact@goodeats.example
            </a>
          </p>
        </div>

        {/* Right */}
        <div className="text-xs sm:text-sm text-gray-400 text-center">
          © {year} Good Eats. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
