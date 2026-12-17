import { HomePage } from "~/features/home/HomePage";
import { site } from "~/content/site";
import { pageMetadata } from "~/lib/seo";

export function meta() {
  return pageMetadata(site.title, site.description, "/", site.origin);
}

export default HomePage;
