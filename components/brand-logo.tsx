import Image from "next/image";
import Link from "next/link";

type BrandLogoProps = {
  compact?: boolean;
};

export function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <Link className="brand-logo" href="/" aria-label="途派熊首页">
      <span className="brand-logo__mark">
        <Image
          src="/brand/tupaixiong-logo.png"
          alt=""
          width={56}
          height={56}
          priority
        />
      </span>
      {!compact && (
        <span className="brand-logo__copy">
          <strong>途派熊</strong>
          <small>两轮租赁运营平台</small>
        </span>
      )}
    </Link>
  );
}
