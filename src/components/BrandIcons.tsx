import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export function SolanaIcon(props: P) {
  return (
    <svg viewBox="0 0 128 128" fill="none" aria-hidden {...props}>
      <path
        d="M26 40.5 39.3 27a4 4 0 0 1 2.8-1.2H102a2 2 0 0 1 1.4 3.4L90.1 42.7a4 4 0 0 1-2.8 1.2H27.4A2 2 0 0 1 26 40.5Z"
        fill="currentColor"
      />
      <path
        d="M26 87.5 39.3 74a4 4 0 0 1 2.8-1.2H102a2 2 0 0 1 1.4 3.4L90.1 89.7a4 4 0 0 1-2.8 1.2H27.4A2 2 0 0 1 26 87.5Z"
        fill="currentColor"
        opacity=".75"
      />
      <path
        d="M103.4 64.9 90.1 51.4a4 4 0 0 0-2.8-1.2H27.4A2 2 0 0 0 26 53.6l13.3 13.5a4 4 0 0 0 2.8 1.2H102a2 2 0 0 0 1.4-3.4Z"
        fill="currentColor"
        opacity=".5"
      />
    </svg>
  );
}

export function MetaMaskIcon(props: P) {
  return (
    <svg viewBox="0 0 128 128" fill="none" aria-hidden {...props}>
      <path d="M116 14 71 47l8.4-19.7L116 14Z" fill="currentColor" />
      <path d="M12 14l44.6 33.3L48.6 27.3 12 14Z" fill="currentColor" opacity=".8" />
      <path d="M99.6 84.6 87.7 102.8l25.5 7 7.3-25.1-20.9-.1Z" fill="currentColor" opacity=".65" />
      <path d="M7.5 84.7l7.3 25.1 25.5-7-11.9-18.2-20.9.1Z" fill="currentColor" opacity=".65" />
      <path d="M39 56.7 32 67.3l25.3 1.1-.9-27.2L39 56.7Z" fill="currentColor" opacity=".9" />
      <path d="M89 56.7 71.4 40.9l-.6 27.5L96 67.3 89 56.7Z" fill="currentColor" opacity=".9" />
      <path d="M40.3 102.8 55.6 95.4 42.4 85.1l-2.1 17.7Z" fill="currentColor" opacity=".5" />
      <path d="M72.4 95.4l15.3 7.4-2.2-17.7-13.1 10.3Z" fill="currentColor" opacity=".5" />
    </svg>
  );
}

export function CryptoComIcon(props: P) {
  return (
    <svg viewBox="0 0 128 128" fill="none" aria-hidden {...props}>
      <path
        d="M64 4 118 35v58L64 124 10 93V35L64 4Zm0 12.6L21 41v46l43 24.4L107 87V41L64 16.6Z"
        fill="currentColor"
      />
      <path
        d="M64 32.5 79 55l-15 9-15-9 15-22.5ZM43 60l12 8-6 18-15-12 9-14Zm42 0 9 14-15 12-6-18 12-8Zm-21 15 13 8-13 12-13-12 13-8Z"
        fill="currentColor"
        opacity=".8"
      />
    </svg>
  );
}

export function GithubIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.24 2.75.12 3.04.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.26 5.69.41.36.78 1.07.78 2.15v3.19c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  );
}

export function TelegramIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M21.9 4.3 18.9 19c-.2 1-.8 1.2-1.7.8l-4.6-3.4-2.2 2.2c-.3.3-.5.5-1 .5l.3-4.7 8.5-7.7c.4-.3-.1-.5-.6-.2L6.9 13 2.4 11.6c-1-.3-1-1 .2-1.4L20.6 3.2c.8-.3 1.5.2 1.3 1.1Z" />
    </svg>
  );
}

export function XIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M18.24 2H21l-6.55 7.48L22.5 22h-6.2l-4.85-6.35L5.9 22H3.14l7.03-8.03L1.5 2h6.36l4.39 5.8L18.24 2Zm-1.09 18.2h1.53L7.02 3.7H5.38l11.77 16.5Z" />
    </svg>
  );
}

export function LovableIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...props}>
      <path d="M12 21s-7.5-4.6-9.5-9A5.4 5.4 0 0 1 12 6.6 5.4 5.4 0 0 1 21.5 12c-2 4.4-9.5 9-9.5 9Z" />
    </svg>
  );
}

export function PumpIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <rect x="2.5" y="9" width="19" height="6" rx="3" transform="rotate(-45 12 12)" fill="currentColor" />
      <path d="M8.5 15.5 15.5 8.5" stroke="currentColor" strokeWidth="1.5" opacity=".35" />
    </svg>
  );
}

export function JupiterIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden {...props}>
      <circle cx="12" cy="12" r="7" fill="currentColor" />
      <ellipse cx="12" cy="12" rx="11" ry="3.6" stroke="currentColor" strokeWidth="1.4" transform="rotate(-20 12 12)" />
    </svg>
  );
}

export function ScanIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden {...props}>
      <circle cx="11" cy="11" r="6" />
      <path d="m16 16 5 5" strokeLinecap="round" />
    </svg>
  );
}

export function BookIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden {...props}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15Z" />
      <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5Z" />
    </svg>
  );
}

export function WalletIcon(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden {...props}>
      <rect x="3" y="6" width="18" height="13" rx="3" />
      <path d="M3 10h18M17 14.5h.01" strokeLinecap="round" />
    </svg>
  );
}
