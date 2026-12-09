export default function Price({ value, currency, className }) {
  return (
    <span className={"price" + (className ? " " + className : "")}>
      <span className="price__num">{value.toLocaleString("en-US")}</span>
      <span className="price__cur">{currency}</span>
    </span>
  );
}
