import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { FiMonitor, FiSmartphone, FiTablet } from "react-icons/fi";
import { useTranslation } from "../../shared/i18n/useTranslation";
import styles from "./AdminLandingPreviewDevice.module.css";

export type PreviewDevice = "phone" | "tablet" | "desktop";

/** The width each preview mode lays the page out at, in CSS pixels. */
const DEVICE_WIDTHS: Record<PreviewDevice, number> = {
  phone: 390,
  tablet: 820,
  desktop: 1280,
};

const DEVICE_OPTIONS: { device: PreviewDevice; Icon: typeof FiMonitor }[] = [
  { device: "phone", Icon: FiSmartphone },
  { device: "tablet", Icon: FiTablet },
  { device: "desktop", Icon: FiMonitor },
];

/** Phone / Tablet / Desktop picker for the homepage preview. */
export function PreviewDeviceSwitch({
  device,
  onChange,
}: {
  device: PreviewDevice;
  onChange: (next: PreviewDevice) => void;
}) {
  const { t } = useTranslation();
  return (
    <div
      className={styles.switch}
      role="radiogroup"
      aria-label={t("admin:landing.preview.device.label")}
    >
      {DEVICE_OPTIONS.map(({ device: option, Icon }) => (
        <button
          key={option}
          type="button"
          role="radio"
          aria-checked={option === device}
          className={styles.option}
          onClick={() => onChange(option)}
        >
          <Icon aria-hidden />
          {t(`admin:landing.preview.device.${option}`)}
        </button>
      ))}
    </div>
  );
}

/**
 * Lays its children out at the chosen device's real width, then scales the
 * result down to fit the panel. The page inside measures its own width (the
 * faces mosaic switches layouts on container width), so a phone preview shows
 * the real phone layout even on a wide admin screen.
 */
export function PreviewDeviceFrame({
  device,
  children,
}: {
  device: PreviewDevice;
  children: ReactNode;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [availableWidth, setAvailableWidth] = useState(0);
  const [contentHeight, setContentHeight] = useState(0);

  useEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      setAvailableWidth(outer.clientWidth);
      setContentHeight(inner.offsetHeight);
    });
    observer.observe(outer);
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  const deviceWidth = DEVICE_WIDTHS[device];
  const scale =
    availableWidth > 0 ? Math.min(1, availableWidth / deviceWidth) : 1;

  return (
    <div
      ref={outerRef}
      className={styles.outer}
      style={{
        height: contentHeight > 0 ? contentHeight * scale : undefined,
      }}
    >
      <div
        ref={innerRef}
        className={styles.inner}
        data-device={device}
        // `--preview-scale` lets the inline editors keep their controls at
        // full size inside the scaled page.
        style={
          {
            width: deviceWidth,
            transform: scale < 1 ? `scale(${scale})` : undefined,
            "--preview-scale": scale,
          } as CSSProperties
        }
      >
        {children}
      </div>
    </div>
  );
}
