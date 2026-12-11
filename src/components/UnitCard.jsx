import { Link } from "react-router-dom";
import Photo from "./Photo.jsx";
import { useLang } from "../hooks/useLang.jsx";
import { price, beds } from "../lib/format.js";

export default function UnitCard({ unit }) {
  const { t, isAr } = useLang();
  const copy = t.units[unit.id];
  return (
    <Link className="ucard" to={`/properties/${unit.id}`}>
      <Photo name={unit.img} className="ucard__ph" />
      <span className="ucard__type">{copy.type}</span>
      <span className="ucard__name">{copy.name}</span>
      <span className="ucard__row">
        <span className="ucard__meta">
          {unit.area} م² · {beds(unit.beds, isAr)}
        </span>
        <span className="ucard__price">{price(unit.price, t.common.currency)}</span>
      </span>
    </Link>
  );
}
