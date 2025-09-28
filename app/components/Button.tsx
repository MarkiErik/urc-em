import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

/**
 * Znovupoužiteľná komponenta tlačidla.
 * Základné štýly (className) sú len príklad, môžete si ich upraviť podľa potreby.
 */
export function Button({ children, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      className="rounded bg-blue-500 px-4 py-2 font-bold text-white hover:bg-blue-700"
    >
      {children}
    </button>
  );
}
