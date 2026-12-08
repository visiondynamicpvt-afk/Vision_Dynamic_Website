import { useEffect, useRef, useState } from "react";
import { Eye } from "lucide-react";
import type { BrandAsset } from "@/lib/assets";
export function SmartImage({
  asset,
  className = "",
  width = 400,
  height = 400,
  initials,
  eager = false,
}: {
  asset: BrandAsset;
  className?: string;
  width?: number;
  height?: number;
  initials?: string;
  eager?: boolean;
}) {
  const [source, setSource] = useState<"local" | "remote" | "placeholder">("local");
  const [loaded, setLoaded] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) {
      setLoaded(false);
      setSource((current) => (current === "local" ? "remote" : "placeholder"));
    } else if (img?.complete) setLoaded(true);
  }, [source]);
  if (source === "placeholder")
    return (
      <div
        className={`image-placeholder ${className}`}
        role="img"
        aria-label={asset.alt}
        data-asset-source={source}
      >
        {initials || <Eye size={40} />}
      </div>
    );
  return (
    <span className={`smart-image ${className}`}>
      <img
        ref={ref}
        className={loaded ? "image-loaded" : "image-pending"}
        src={asset[source]}
        alt={asset.alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        data-asset-source={source}
        onLoad={() => setLoaded(true)}
        onError={() => {
          setLoaded(false);
          setSource(source === "local" ? "remote" : "placeholder");
        }}
      />
      {!loaded && (
        <span className="image-loading" aria-hidden="true">
          {initials || <Eye size={22} />}
        </span>
      )}
    </span>
  );
}
