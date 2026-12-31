import type { TechId } from "@/lib/portfolioData";

export function TechIcon({
  id,
  className = "h-4 w-4",
}: {
  id: TechId;
  className?: string;
}) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className,
    "aria-hidden": true as const,
  };

  switch (id) {
    case "nextjs":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9.25" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M8.5 16V8.5L16.8 18.8M15.5 8.5V13.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "react":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="1.8" fill="currentColor" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="currentColor" strokeWidth="1.5" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );

    case "angular":
      return (
        <svg {...common}>
          <path
            d="M12 2.8L20 5.7L18.6 16.5L12 21.2L5.4 16.5L4 5.7L12 2.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M8.8 15.8L12 7.8L15.2 15.8M9.8 13.4H14.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "typescript":
      return (
        <svg {...common}>
          <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M7.4 10.6H12M9.7 10.6V16.8M16.8 11.4C16.3 10.8 15.5 10.5 14.7 10.7C13.8 10.9 13.4 11.5 13.5 12.2C13.7 13.1 15.3 13.3 16.2 13.8C17 14.3 17.2 15.5 16.3 16.3C15.5 17 14 17 13.1 16.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "javascript":
      return (
        <svg {...common}>
          <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M10.5 10.5V15.3C10.5 16.4 9.7 16.9 8.7 16.9C8 16.9 7.5 16.5 7.2 16M16.8 11.4C16.3 10.8 15.5 10.5 14.7 10.7C13.8 10.9 13.4 11.5 13.5 12.2C13.7 13.1 15.3 13.3 16.2 13.8C17 14.3 17.2 15.5 16.3 16.3C15.5 17 14 17 13.1 16.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "tailwind":
      return (
        <svg {...common}>
          <path
            d="M6.8 10.2C7.6 7.4 9.6 6.2 12 6.8C13.5 7.2 14.2 8.4 15.2 9.1C16.4 9.9 18 9.6 19.2 8.3C18.4 11.1 16.4 12.3 14 11.7C12.5 11.3 11.8 10.1 10.8 9.4C9.6 8.6 8 8.9 6.8 10.2Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4.8 15.7C5.6 12.9 7.6 11.7 10 12.3C11.5 12.7 12.2 13.9 13.2 14.6C14.4 15.4 16 15.1 17.2 13.8C16.4 16.6 14.4 17.8 12 17.2C10.5 16.8 9.8 15.6 8.8 14.9C7.6 14.1 6 14.4 4.8 15.7Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "nodejs":
      return (
        <svg {...common}>
          <path
            d="M12 2.8L19.8 7.3V16.7L12 21.2L4.2 16.7V7.3L12 2.8Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 14.8V9.2L14.5 14.8V9.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "java":
      return (
        <svg {...common}>
          <path
            d="M5.5 11.5H15.5V15C15.5 17.2 13.7 19 11.5 19H9.5C7.3 19 5.5 17.2 5.5 15V11.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M15.5 12.5H17.3C18.5 12.5 19.3 13.3 19.3 14.4C19.3 15.5 18.5 16.3 17.3 16.3H15.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M8.5 8.5C8.5 7.2 9.8 6.8 9.8 5.5M12 8.5C12 7.2 13.3 6.8 13.3 5.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    case "spring":
      return (
        <svg {...common}>
          <path
            d="M19.5 5.5C18.4 13.2 14.3 18.5 7.5 18.5C5.9 18.5 4.8 17.4 4.8 15.8C4.8 9.5 10.6 5.5 19.5 5.5Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 18.5C8.4 15.8 11.6 12.8 15 10.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "python":
      return (
        <svg {...common}>
          <path
            d="M12 4C9.2 4 8.5 5.2 8.5 7V9H12.5V10H7C5.3 10 4 11.3 4 13.2C4 15.1 5.2 16.2 6.8 16.2H8.5V14.2C8.5 12.5 9.8 11.5 11.5 11.5H15C16.2 11.5 17 10.7 17 9.5V7C17 5.2 15.5 4 12 4Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <path
            d="M12 20C14.8 20 15.5 18.8 15.5 17V15H11.5V14H17C18.7 14 20 12.7 20 10.8C20 8.9 18.8 7.8 17.2 7.8H15.5V9.8C15.5 11.5 14.2 12.5 12.5 12.5H9C7.8 12.5 7 13.3 7 14.5V17C7 18.8 8.5 20 12 20Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "fastapi":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M12.8 6.8L8.2 13H12L11.2 17.2L15.8 11H12L12.8 6.8Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "dotnet":
      return (
        <svg {...common}>
          <rect x="3" y="5.5" width="18" height="13" rx="3.5" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="7.4" cy="14.2" r="1.1" fill="currentColor" />
          <path
            d="M10.5 14.8V9.2L14.8 14.8V9.2M17.2 9.2V14.8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "postgresql":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M4.5 6.5V17.5C4.5 19.16 7.86 20.5 12 20.5C16.14 20.5 19.5 19.16 19.5 17.5V6.5"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M4.5 12C4.5 13.66 7.86 15 12 15C16.14 15 19.5 13.66 19.5 12"
            stroke="currentColor"
            strokeWidth="1.6"
          />
        </svg>
      );

    case "sanity":
      return (
        <svg {...common}>
          <rect x="3.5" y="3.5" width="17" height="17" rx="4" stroke="currentColor" strokeWidth="1.6" />
          <path
            d="M15.4 9.2C14.7 8.2 13.4 7.7 11.9 7.8C10.2 7.9 9 8.9 9.1 10.2C9.2 11.5 10.8 11.9 12.6 12.3C14.3 12.7 15.6 13.4 15.4 14.9C15.2 16.3 13.6 17.1 11.7 17C10.2 16.9 9 16.2 8.4 15.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "docker":
      return (
        <svg {...common}>
          <path
            d="M4 13.2H18.5C18.5 16.6 15.7 19 11.8 19C7.8 19 4.4 16.7 4 13.2Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M18.5 13.2C19.6 12.9 20.5 12.2 20.8 11.1C19.7 10.9 18.8 11.2 18.3 11.8"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <rect x="6.5" y="9.5" width="2.8" height="2.4" rx="0.5" stroke="currentColor" strokeWidth="1.35" />
          <rect x="10.2" y="9.5" width="2.8" height="2.4" rx="0.5" stroke="currentColor" strokeWidth="1.35" />
          <rect x="13.9" y="9.5" width="2.8" height="2.4" rx="0.5" stroke="currentColor" strokeWidth="1.35" />
          <rect x="10.2" y="6.2" width="2.8" height="2.4" rx="0.5" stroke="currentColor" strokeWidth="1.35" />
        </svg>
      );

    case "aws":
      return (
        <svg {...common}>
          <path
            d="M7 13.5C5.2 13.5 4 12.3 4 10.6C4 9.1 5.1 7.9 6.6 7.8C7.2 5.6 9.2 4.2 11.6 4.2C14.4 4.2 16.6 6.2 16.9 8.9C18.7 9.1 20 10.4 20 12.1C20 13.5 18.9 14.5 17.5 14.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 17.4C8.8 19.6 14.6 19.8 18.5 17.2M16.6 16.6L18.9 17L18.2 19.2"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "rxjs":
      return (
        <svg {...common}>
          <path
            d="M4.5 14.5C6.5 9.2 10.2 6.5 14.2 7.2C17.5 7.8 19.5 10.6 19.2 13.8C18.9 17 16 19.2 12.4 18.8C9.8 18.5 8 16.6 8.3 14.2C8.6 12.2 10.3 11 12.4 11.3C14 11.5 15 12.8 14.7 14.2"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "ai":
    default:
      return (
        <svg {...common}>
          <path
            d="M12 3.2L14 9.2L20 11.2L14 13.2L12 19.2L10 13.2L4 11.2L10 9.2L12 3.2Z"
            stroke="currentColor"
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
          <circle cx="18.2" cy="5.8" r="1.2" fill="currentColor" />
        </svg>
      );
  }
}
