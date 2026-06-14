const TopBar = () => {
    return (
        <div className="h-[28px] bg-[#d9dee7]/80">
            <div className="mx-auto flex h-full max-w-[1360px] items-center justify-end gap-5 px-4 text-[12px] text-black/80">
                <a href="#" className="hover:text-black transition">Careers at EduService</a>
                <a href="#" className="hover:text-black transition">Login As Student</a>
                <a href="#" className="hover:text-black transition">Login As Partner</a>
            </div>
        </div>
    );
};

export default TopBar;