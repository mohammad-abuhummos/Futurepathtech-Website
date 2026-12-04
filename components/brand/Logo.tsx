import Image from "next/image";

const files = {
  horizontalLight: {
    src: "/brand/futurepathtech-logo-horizontal-light.svg",
    width: 990,
    height: 190,
  },
  sloganDark: {
    src: "/brand/futurepathtech-logo-slogan-dark.svg",
    width: 990,
    height: 190,
  },
} as const;

export function Logo({
  variant,
  alt,
  className,
  priority = false,
}: {
  variant: keyof typeof files;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const file = files[variant];

  return (
    <Image
      src={file.src}
      alt={alt}
      width={file.width}
      height={file.height}
      priority={priority}
      className={`brand-logo h-auto w-auto ${className ?? ""}`}
    />
  );
}
