const MenuItem = ({ title }: { title: string }) => {
  return (
    <button className="flex items-center gap-2 text-[16px] text-black/80 transition hover:text-orange-500">
      {title}
      <svg
        width="10"
        height="8"
        viewBox="0 0 8 5"
        fill="currentColor"
      >
        <path d="M0 0L4 5L8 0H0Z" />
      </svg>
    </button>
  );
};

const Navbar = () => {
  return (
    <nav className="bg-white">
      <div className="mx-auto flex h-[72px] max-w-[1360px] items-center justify-between px-4">

        {/* Logo */}
        <a href="/">
          <img
            src="/logo.png"
            alt="EduService"
            className="h-[48px] w-auto"
          />
        </a>

        {/* Right Side */}
        <div className="flex items-center gap-10">

          <div className="hidden items-center gap-8 lg:flex">
            <MenuItem title="Services" />
            <MenuItem title="Study Abroad" />
            <MenuItem title="Insights" />
            <MenuItem title="Scholarships" />
            <MenuItem title="About Us" />
          </div>

          <button className="h-[38px] rounded border-2 border-black/80 px-5 text-[11px] font-semibold tracking-wider transition hover:bg-black hover:text-white">
            GET STARTED
          </button>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;