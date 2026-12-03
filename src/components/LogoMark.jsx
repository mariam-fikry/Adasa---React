import { Aperture } from 'lucide-react';

/**
 * Brand emblem for Adasa featuring an orange-gold camera aperture icon.
 */
export default function LogoMark({ size = 'md' }) {
  const boxSize = size === 'sm' ? 'w-9 h-9 rounded-xl' : 'w-11 h-11 rounded-2xl';
  const iconSize = size === 'sm' ? 'w-5 h-5' : 'w-6 h-6';

  return (
    <span
      className={`${boxSize} inline-flex items-center justify-center bg-linear-to-br from-orange-500 to-amber-500 text-white shadow-lg shadow-orange-500/25 ring-1 ring-orange-400/30 shrink-0`}
    >
      <Aperture className={iconSize} />
    </span>
  );
}
