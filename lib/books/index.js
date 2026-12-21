import macro from "./macro.json";
import java from "./java.json";
import sql from "./sql.json";
import publicServices from "./public-services.json";
import investment from "./investment.json";

export const books = { macro, java, sql, "public-services": publicServices, investment };
export const getBook = (slug) => books[slug];
