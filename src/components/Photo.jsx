import { img } from "../lib/asset.js";

// A photograph with the site's tint. The frame is cropped here, not in the file.
export default function Photo({ name, alt = "", className = "", soft = false, eager = false, style }) {
  return (
    <div className={`ph ${soft ? "ph--soft" : ""} ${className}`.trim()} style={style}>
      <img src={img(name)} alt={alt} loading={eager ? "eager" : "lazy"} decoding="async" />
    </div>
  );
}
