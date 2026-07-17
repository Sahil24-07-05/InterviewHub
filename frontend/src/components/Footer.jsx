const Container = ({ className = "", children }) => (
  <div className={`mx-auto w-full max-w-6xl px-6 ${className}`}>{children}</div>
);

function Footer() {
  return (
    <footer className="bg-[#13152B] py-14 text-white/70">
      <Container>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-lg font-bold text-white">
                Interview<span className="text-[#7C5CFC]">Hub</span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed">
              Helping students turn preparation into confidence, one mock
              interview at a time.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="/" className="hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#find" className="hover:text-white">
                  Find Interviewers
                </a>
              </li>
              <li>
                <a href="#how" className="hover:text-white">
                  How It Works
                </a>
              </li>
              <li>
                <a href="/signup" className="hover:text-white">
                  Sign Up
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Contact</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>support@interviewhub.app</li>
              <li>+91 98765 43210</li>
              <li>Indore, Madhya Pradesh, India</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Legal</h4>
            <ul className="mt-4 space-y-2 text-sm">
              <li>
                <a href="#" className="hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-10 border-white/10" />
        <p className="text-center text-xs text-white/40">
          © {new Date().getFullYear()} InterviewHub. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
