import Logo from '../ui/Logo';

export default function Footer() {
  const quickLinks = ['Home', "Type's Of plant's", 'Contact', 'Privacy'];

  return (
    <footer className="border-t border-white/10 mt-20" id="contact">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20">
          {/* Left - Brand */}
          <div>
            <a href="#home" className="inline-block mb-6">
              <Logo iconSize="h-10 w-10" textSize="text-2xl" />
            </a>
            <p className="text-sm text-white leading-relaxed mb-10 max-w-xs">
              "From lush indoor greens to vibrant outdoor blooms, our plants are crafted to thrive and elevate your living environment."
            </p>
            <div className="flex items-center gap-8">
              <a href="#" className="text-sm font-semibold text-white hover:text-gold transition-colors duration-300">FB</a>
              <a href="#" className="text-sm font-semibold text-white hover:text-gold transition-colors duration-300">TW</a>
              <a href="#" className="text-sm font-semibold text-white hover:text-gold transition-colors duration-300">LI</a>
            </div>
          </div>

          {/* Middle - Quick Links */}
          <div>
            <h3 className="font-sans text-lg font-semibold text-white mb-6">
              Quick Link's
            </h3>
            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-white underline underline-offset-4 decoration-white/50
                      hover:decoration-white transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Right - Subscribe + Copyright */}
          <div className="flex flex-col justify-between">
            <div>
              <h3 className="font-sans text-lg font-semibold text-white mb-6">
                For Every Update.
              </h3>
              {/* Input + Button in single bordered container */}
              <div className="flex items-center border border-white/40 rounded-lg overflow-hidden pl-5 pr-1.5 py-1.5">
                <input
                  type="email"
                  placeholder="Enter Email"
                  className="flex-1 bg-transparent text-sm text-white placeholder:text-white/40 outline-none"
                />
                <button
                  className="px-6 py-2.5 bg-white text-primary font-semibold text-sm rounded-lg
                    hover:bg-white/90 transition-colors duration-300 cursor-pointer shrink-0"
                >
                  SUBSCRIBE
                </button>
              </div>
            </div>

            <p className="text-sm text-white mt-10 md:mt-0 md:text-right">
              FloraVision © all right reserve
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
