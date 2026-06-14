interface SectionHeaderProps {
    label?: string;
    heading?: string;
    description?: string;
    /** Show blue lines around the label */
    withLines?: boolean;
    /** Center-align the header */
    centered?: boolean;
    /** Support light or dark backgrounds */
    theme?: "light" | "dark";
    /** Custom class for the wrapper */
    className?: string;
}

export default function SectionHeader({
    label,
    heading,
    description,
    withLines = false,
    centered = true,
    theme = "light",
    className = "",
}: SectionHeaderProps) {
    const isDark = theme === "dark";

    return (
        <div className={`mb-14 ${centered ? "text-center" : ""} ${className}`}>
            {label && (
                <div
                    className={`inline-flex flex-col items-center gap-2 ${centered ? "" : "items-start"
                        }`}
                >
                    {withLines && (
                        <div className={`h-[2px] w-80 ${isDark ? "bg-white/10" : "bg-brand-blue"}`} />
                    )}
                    <span className="text-[18px] font-medium text-brand-orange md:text-[26px]">
                        {label}
                    </span>
                    {withLines && (
                        <div className={`h-[2px] w-80 ${isDark ? "bg-white/10" : "bg-brand-blue"}`} />
                    )}
                </div>
            )}
            {heading && (
                <h2
                    className={`${label ? "mt-3" : ""} text-[26px] font-medium ${isDark ? "text-white" : "text-black"} md:text-[30px]`}
                >
                    {heading}
                </h2>
            )}
            {description && (
                <p className={`mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed ${isDark ? "text-white/80" : "text-gray-600"}`}>
                    {description}
                </p>
            )}
        </div>
    );
}
