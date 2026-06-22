import Link from "next/link";

const variants = {
    primary:
        "bg-primary text-black hover:opacity-90",
    outline:
        "border-b border-primary bg-transparent text-primary! hover:bg-primary/10",
    secondary: "bg-black text-primary hover:opacity-90",
    ghost: "bg-transparent text-foreground hover:bg-white/10",
};

export default function Button({
    children,
    className = "",
    variant = "primary",
    type = "button",
    disabled = false,
    showIcon = true,
    href,
    ...props
}) {
    const icon = (
        <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden
            className="size-[1.1vw] min-h-[14px] min-w-[14px] shrink-0"
        >
            <path
                d="M17.0747 12.9201L17.0804 17.0609L12.9397 17.0655L10.0155 20L7.07986 17.0758L2.93911 17.0804L2.93451 12.9351L0 10.0109L2.92416 7.08101L2.91842 2.94026L7.06491 2.93451L9.98908 0L12.919 2.92417L17.0597 2.91957L17.0655 7.06491L20 9.99023L17.0747 12.9201Z"
                fill="currentColor"
            />
        </svg>
    );

    const styles = `inline-flex cursor-pointer items-center justify-center gap-2 lg:gap-[0.6vw] py-2 px-3 lg:px-[1.3vw] lg:py-[0.6vw] text-[12px] lg:text-[1vw] leading-none font-normal lg:font-medium transition-all disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`;

    const content = (
        <>
            <span>{children}</span>
            {showIcon && icon}
        </>
    );

    if (href) {
        return (
            <Link
                href={href}
                className={styles}
                {...props}
                data-mouse-follower=""
            >
                {content}
            </Link>
        );
    }

    return (
        <button
            type={type}
            disabled={disabled}
            className={styles}
            {...props}
            data-mouse-follower=""
        >
            {content}
        </button>
    );
}
