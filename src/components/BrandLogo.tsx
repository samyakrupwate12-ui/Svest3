interface BrandLogoProps {
  compact?: boolean;
}

/** Displays the supplied artwork without its large outer whitespace. */
export default function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="380 761 1329 434"
      width="1329"
      height="434"
      role="img"
      aria-label="SVEST"
      className={`${compact ? 'w-20 sm:w-24' : 'w-28 sm:w-32'} h-auto shrink-0 rounded-md bg-white`}
    >
      <image href="/svest-logo-2026.png" width="2000" height="2000" />
    </svg>
  );
}
