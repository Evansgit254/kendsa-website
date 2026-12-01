import { about } from "./about";
import { footer } from "./footer";
import { home } from "./home";
import { pages } from "./pages";
import { services } from "./services";
import { site } from "./site";
import type { Content } from "./types";

/**
 * The built-in content: what the site shows for a document that has not been
 * saved in the admin dashboard, and all it shows when there is no database
 * (spec section 15.4).
 */
export const defaultContent: Content = {
  site,
  pages,
  home,
  about,
  services,
  footer,
};
