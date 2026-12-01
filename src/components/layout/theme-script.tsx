// Sets the theme before the page paints, so there is no flash of the other one
// (spec section 5.7). A choice made with the switch wins. Without one, the
// device setting decides. If storage is blocked, the script leaves the page
// alone and the stylesheet follows the device.
const script = `(function(){try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){}})()`;

/** Goes in <head>. The browser runs it while reading the page, before painting. */
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
