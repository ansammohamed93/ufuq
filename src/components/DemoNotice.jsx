import { useLang } from "../hooks/useLang.jsx";

export default function DemoNotice() {
  const { t } = useLang();
  return <p className="demo-notice">{t.demo}</p>;
}
