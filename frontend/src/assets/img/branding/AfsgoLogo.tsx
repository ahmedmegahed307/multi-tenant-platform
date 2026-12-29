import afsgoLogo from "./afsgo-logo.png";

interface AfsgoLogoProps {
  /** Rendered height in px; width follows the artwork. */
  height?: number;
  /** Sits on a dark background, so give it a white chip to keep the blue legible. */
  onDark?: boolean;
}

const AfsgoLogo = ({ height = 29, onDark = false }: AfsgoLogoProps) => {
  const img = (
    <img src={afsgoLogo} alt="AFSGO" style={{ height, width: "auto", display: "block" }} />
  );
  if (!onDark) return img;

  return (
    <span
      style={{
        display: "inline-block",
        background: "white",
        borderRadius: Math.round(height / 4),
        padding: `${Math.round(height / 6)}px ${Math.round(height / 3)}px`,
      }}
    >
      {img}
    </span>
  );
};

export default AfsgoLogo;
