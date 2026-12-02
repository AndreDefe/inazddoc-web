import { Link } from "react-router-dom";
import { RELATED_SERVICES } from "@/data/pages";

export function RelatedServices() {
  return (
    <aside className="related-box">
      <h3 className="mb-4 text-[16px] font-semibold text-[#333]">
        Affidati a INAZ DDoc
      </h3>
      <ul className="m-0 list-none space-y-0 p-0">
        {RELATED_SERVICES.map((s) => (
          <li key={s.path} className="border-b border-[#eee] last:border-0">
            <Link to={s.path} className="related-link">
              <span>{s.label}</span>
              <i className="fa fa-angle-right" aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
