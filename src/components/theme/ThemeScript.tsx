/**
 * Inline theme bootstrap script run before hydration to prevent theme flash.
 * Reads `av-theme` from localStorage and falls back to `prefers-color-scheme`.
 */
export function ThemeScript() {
	const code = `
(function() {
  try {
    var saved = localStorage.getItem('av-theme');
    var theme = saved === 'dark' || saved === 'light'
      ? saved
      : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'light');
  }
})();
`;

	return <script dangerouslySetInnerHTML={{__html: code}} />;
}
