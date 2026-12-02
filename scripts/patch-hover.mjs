import fs from "node:fs";

// ServicesSection — add service-card class
{
  const p = "src/components/home/ServicesSection.tsx";
  let s = fs.readFileSync(p, "utf8");
  s = s.replace(
    'className="group border border-[#e4e4e4] bg-service px-7 py-10 text-center transition-colors hover:bg-white"',
    'className="service-card group border border-[#e4e4e4] bg-service px-7 py-10 text-center"',
  );
  fs.writeFileSync(p, s);
  console.log("patched ServicesSection");
}

// Header — nav dropdown animation class
{
  const p = "src/components/layout/Header.tsx";
  let s = fs.readFileSync(p, "utf8");
  s = s.replace(
    'className="invisible absolute left-0 top-full z-50 min-w-[260px] bg-white py-2 opacity-0 shadow-lg transition-opacity duration-150 group-hover:visible group-hover:opacity-100"',
    'className="nav-dropdown invisible absolute left-0 top-full z-50 min-w-[260px] bg-white py-2 opacity-0 shadow-lg group-hover:visible group-hover:opacity-100"',
  );
  s = s.replace(
    'className="invisible absolute left-full top-0 z-50 min-w-[280px] bg-white py-2 opacity-0 shadow-lg group-hover/sub:visible group-hover/sub:opacity-100"',
    'className="nav-dropdown invisible absolute left-full top-0 z-50 min-w-[280px] bg-white py-2 opacity-0 shadow-lg group-hover/sub:visible group-hover/sub:opacity-100"',
  );
  // submenu item hover slide
  s = s.replaceAll(
    "hover:bg-[#f7f7f7] hover:text-brand",
    "transition-colors duration-300 hover:bg-[#f7f7f7] hover:text-brand",
  );
  fs.writeFileSync(p, s);
  console.log("patched Header");
}
