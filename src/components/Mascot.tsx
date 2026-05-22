import Image from "next/image";

type Props = {
  size?: number;
  className?: string;
  priority?: boolean;
};

/**
 * The Mwebchat mascot (orange robot). Always renders the same source; size only.
 */
export function Mascot({ size = 64, className, priority = false }: Props) {
  return (
    <Image
      src="/mascot.png"
      alt="Mascote Mwebchat"
      width={size}
      height={size}
      priority={priority}
      className={className}
    />
  );
}
