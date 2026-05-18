import { Link, useLocation } from "react-router-dom";

export default function PageToggle() {
  const location = useLocation();

  const isGift = location.pathname === "/gift-packages";
  const isKhalid = location.pathname === "/khalid-bin-walid";

  return (
    <div className="flex rounded-full border border-amber-200/20 bg-white/10 p-1 backdrop-blur-xl">
      <Link
        to="/gift-packages"
        className={`rounded-full px-4 py-2 text-sm font-bold transition ${
          isGift
            ? "bg-amber-300 text-[#211004]"
            : "bg-transparent text-white/70 hover:text-amber-200"
        }`}
      >
        Gift Package
      </Link>

      <Link
        to="/khalid-bin-walid"
        className={`rounded-full px-4 py-2 text-sm font-bold transition ${
          isKhalid
            ? "bg-amber-300 text-[#211004]"
            : "bg-transparent text-white/70 hover:text-amber-200"
        }`}
      >
        Khalid Bin Walid
      </Link>
    </div>
  );
}