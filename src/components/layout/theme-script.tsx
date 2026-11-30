/**
 * Runs before paint to apply the persisted theme (default: dark), so there is no flash.
 * Rendered in <head> by the root layout (server component).
 */
const script = `(function(){try{var t=localStorage.getItem('theme');var d=t?t==='dark':true;var c=document.documentElement.classList;c.toggle('dark',d);}catch(e){}})();`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
