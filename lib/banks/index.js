import macro from "./macro.json";
import java from "./java.json";
import sql from "./sql.json";
import publicServices from "./public-services.json";
import investment from "./investment.json";

export const banks = { macro, java, sql, "public-services": publicServices, investment };
export const getBank = (slug) => banks[slug];
export const bankCount = (slug) =>
  banks[slug]?.sections.reduce((n, s) => n + s.questions.length, 0) ?? 0;
