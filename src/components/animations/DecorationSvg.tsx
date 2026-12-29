import type { DecorationType } from "@/types/card";

interface DecorationSvgProps {
  type: DecorationType;
  accentColor?: string;
  size?: number;
  className?: string;
}

export function DecorationSvg({
  type,
  accentColor = "#ec6b91",
  size = 38,
  className = "",
}: DecorationSvgProps) {
  switch (type) {
    case "hearts":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M24 40.5C24 40.5 7 29.8 7 17.5C7 11.7 11.4 7.5 16.8 7.5C20.2 7.5 22.8 9.2 24 11.6C25.2 9.2 27.8 7.5 31.2 7.5C36.6 7.5 41 11.7 41 17.5C41 29.8 24 40.5 24 40.5Z"
            fill={accentColor}
            fillOpacity="0.88"
          />
          <path
            d="M15.5 13C13.5 13.8 12.2 15.6 12 17.8"
            stroke="#ffffff"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeOpacity="0.7"
          />
        </svg>
      );

    case "stars":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M24 5L28.8 17.2L42 18.4L32 27L35 40L24 33.2L13 40L16 27L6 18.4L19.2 17.2L24 5Z"
            fill="#f7c95c"
            stroke="#fff4cf"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <circle cx="38" cy="10" r="2.2" fill="#ffe89c" />
        </svg>
      );

    case "flowers":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="24" cy="12" rx="6" ry="9" fill={accentColor} fillOpacity="0.82" />
          <ellipse cx="24" cy="36" rx="6" ry="9" fill={accentColor} fillOpacity="0.82" />
          <ellipse cx="12" cy="24" rx="9" ry="6" fill={accentColor} fillOpacity="0.72" />
          <ellipse cx="36" cy="24" rx="9" ry="6" fill={accentColor} fillOpacity="0.72" />
          <circle cx="24" cy="24" r="6" fill="#ffd97d" />
          <circle cx="24" cy="24" r="2.5" fill="#fff7da" />
        </svg>
      );

    case "balloons":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <ellipse cx="19" cy="18" rx="10" ry="12.5" fill={accentColor} fillOpacity="0.9" />
          <ellipse cx="31" cy="21" rx="8.5" ry="10.5" fill="#9c7cf4" fillOpacity="0.85" />
          <path
            d="M15 13C14 15 14 17.5 14.5 19"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.75"
          />
          <path
            d="M19 31C18 35 21 38 19 43"
            stroke="#c7b5cc"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M31 32C32 36 29 39 31 43"
            stroke="#c7b5cc"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "butterflies":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M23 23C16 11 6 12 7 21C8 27 16 27 23 25Z"
            fill={accentColor}
            fillOpacity="0.85"
          />
          <path
            d="M25 23C32 11 42 12 41 21C40 27 32 27 25 25Z"
            fill={accentColor}
            fillOpacity="0.85"
          />
          <path
            d="M23 26C16 28 11 35 16 39C20 42 23 35 23 28Z"
            fill="#a78bfa"
            fillOpacity="0.8"
          />
          <path
            d="M25 26C32 28 37 35 32 39C28 42 25 35 25 28Z"
            fill="#a78bfa"
            fillOpacity="0.8"
          />
          <rect x="22.8" y="16" width="2.4" height="17" rx="1.2" fill="#4b345e" />
        </svg>
      );

    case "sparkles":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M24 4L27.5 18.5L42 22L27.5 25.5L24 40L20.5 25.5L6 22L20.5 18.5L24 4Z"
            fill="#ffd670"
            fillOpacity="0.95"
          />
          <path
            d="M37 6L38.5 11.5L44 13L38.5 14.5L37 20L35.5 14.5L30 13L35.5 11.5L37 6Z"
            fill="#ffffff"
            fillOpacity="0.9"
          />
        </svg>
      );

    case "confetti":
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <rect x="9" y="10" width="6" height="10" rx="2" transform="rotate(-24 9 10)" fill={accentColor} />
          <rect x="28" y="8" width="6" height="9" rx="2" transform="rotate(20 28 8)" fill="#f7c95c" />
          <circle cx="22" cy="24" r="3.5" fill="#7c68ee" />
          <rect x="13" y="30" width="7" height="5" rx="2" transform="rotate(15 13 30)" fill="#5cc8a1" />
          <rect x="31" y="27" width="6" height="10" rx="2" transform="rotate(-18 31 27)" fill="#f472b6" />
          <circle cx="38" cy="18" r="2.5" fill="#60a5fa" />
        </svg>
      );

    case "illustrations":
    default:
      return (
        <svg
          width={size}
          height={size}
          viewBox="0 0 48 48"
          fill="none"
          className={className}
          aria-hidden="true"
        >
          <path
            d="M24 23C16 14 7 17 10 24C12 29 19 27 24 24Z"
            fill={accentColor}
            fillOpacity="0.9"
          />
          <path
            d="M24 23C32 14 41 17 38 24C36 29 29 27 24 24Z"
            fill={accentColor}
            fillOpacity="0.9"
          />
          <path
            d="M22 25L15 40L21 37L24 26Z"
            fill={accentColor}
            fillOpacity="0.72"
          />
          <path
            d="M26 25L33 40L27 37L24 26Z"
            fill={accentColor}
            fillOpacity="0.72"
          />
          <circle cx="24" cy="24" r="4.5" fill="#ffe0a3" />
        </svg>
      );
  }
}
