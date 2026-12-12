import Image from "next/image";

export function Logo({ className = "h-8 w-auto max-w-[120px]" }: { className?: string } = {}) {
  return (
    <Image
      src="/brand/qub-ai-logo.webp"
      alt="QUB AI"
      width={2172}
      height={724}
      unoptimized
      preload
      className={className}
    />
  );
}
