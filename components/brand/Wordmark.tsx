import Image from "next/image";

/** The Notisse logo (blue mark, black word) from public/brand, used as supplied. */
export function Wordmark({ className = "", width = 101 }: { className?: string; width?: number }) {
  return <Image src="/brand/notisse-logo.svg" alt="Notisse" width={width} height={Math.round((width * 331) / 1199)} priority className={className} />;
}
