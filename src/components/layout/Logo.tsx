import Image from "next/image";

export function Logo({ className = "h-8 w-auto max-w-[120px]" }: { className?: string } = {}) {
  return (
    <Image
      src="/brand/qubs-ai-logo.png"
      alt="QUBS AI"
      width={2170}
      height={725}
      unoptimized
      preload
      className={`${className} object-contain`}
    />
  );
}
