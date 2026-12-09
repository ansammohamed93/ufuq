// خط رفيع بيرسم نفسه لما يظهر في الشاشة. تفصيلة هادية، مش الحركة الأساسية.
export default function DrawLine({ className = "" }) {
  return <span className={"drawline " + className} aria-hidden="true" />;
}
