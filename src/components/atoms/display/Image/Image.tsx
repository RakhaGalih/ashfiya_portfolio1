import { useEffect, useMemo, useState } from "react";
import styles from "./Image.module.css";
import type { ImageProps } from "./Image.types";
import { COLORS } from "../../../../styles/colors";

const DEFAULT_FALLBACK_SRC =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%234a000d'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23faf6f0' font-family='serif' font-size='20'%3EAshfiya%27s Portfolio%3C/text%3E%3C/svg%3E";

export const Image = ({
  src,
  alt = "image",
  width = "100%",
  height = "auto",
  borderRadius = 0,

  border,
  borderWidth = 0,
  borderColor = "primary",
  borderStyle = "solid",

  fit = "cover",
  objectPosition = "center center",
  className,
  style,
  loading = "lazy",
  skeleton = true,
  loadingIndicator,
  placeholderSrc,
}: ImageProps) => {
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [objectUrl, setObjectUrl] = useState<string | null>(null);
  const [usePlaceholder, setUsePlaceholder] = useState(false);

  const computedBorder =
    border ??
    (borderWidth
      ? `${borderWidth} ${borderStyle} ${COLORS[borderColor]}`
      : undefined);

  const indicatorMode = loadingIndicator ?? (skeleton ? "skeleton" : false);
  const fallbackSrc = placeholderSrc ?? DEFAULT_FALLBACK_SRC;

  const resolvedSrc = useMemo(() => objectUrl ?? src, [objectUrl, src]);
  const displaySrc = usePlaceholder ? fallbackSrc : resolvedSrc;

  useEffect(() => {
    setUsePlaceholder(false);

    if (indicatorMode !== "percent") {
      setObjectUrl(null);
      setProgress(0);
      setIsLoading(true);
      return;
    }

    let isMounted = true;
    let xhr: XMLHttpRequest | null = null;
    let tempUrl: string | null = null;

    const loadWithProgress = () => {
      try {
        xhr = new XMLHttpRequest();
        xhr.open("GET", src, true);
        xhr.responseType = "blob";

        xhr.onprogress = (event) => {
          if (!isMounted || !event.lengthComputable) return;
          const percent = Math.round((event.loaded / event.total) * 100);
          setProgress(percent);
        };

        xhr.onload = () => {
          if (!isMounted) return;

          if (xhr?.status && xhr.status >= 200 && xhr.status < 300 && xhr.response) {
            tempUrl = URL.createObjectURL(xhr.response);
            setObjectUrl(tempUrl);
            setProgress(100);
          } else {
            setUsePlaceholder(true);
          }
        };

        xhr.onerror = () => {
          if (!isMounted) return;
          setUsePlaceholder(true);
        };

        xhr.send();
      } catch {
        if (isMounted) {
          setUsePlaceholder(true);
        }
      } 
    };

    setIsLoading(true);
    setProgress(0);
    loadWithProgress();

    return () => {
      isMounted = false;
      xhr?.abort();

      if (tempUrl) {
        URL.revokeObjectURL(tempUrl);
      }
    };
  }, [indicatorMode, src]);

  return (
    <div
      className={`${styles.wrapper} ${className ?? ""}`}
      style={{
        width,
        height,
        borderRadius,
        border: computedBorder,
        ...style,
      }}
    >
      {/* SKELETON */}
      {indicatorMode === "skeleton" && isLoading && (
        <div className={styles.skeleton} />
      )}

      {indicatorMode === "percent" && isLoading && (
        <div className={styles.percentOverlay}>
          <span className={styles.percentText}>{progress}%</span>
        </div>
      )}

      {/* IMAGE */}
      <img
        src={displaySrc}
        alt={alt}
        loading={loading}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          if (!usePlaceholder) {
            setUsePlaceholder(true);
            return;
          }

          setIsLoading(false);
        }}
        className={styles.image}
        style={{
          objectFit: fit,
          objectPosition,
          borderRadius,
          opacity: isLoading ? 0 : 1,
        }}
      />
    </div>
  );
};
