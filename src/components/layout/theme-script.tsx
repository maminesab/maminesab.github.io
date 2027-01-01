const code = 'try{if(localStorage.getItem("theme")==="light")document.documentElement.dataset.theme="light"}catch{}';

/** Applies the saved choice before the first paint, so the page never flashes in the wrong colours. The CSP allows it by its hash. */
export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
