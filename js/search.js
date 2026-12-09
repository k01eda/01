export function initSearch() {
  const input = document.getElementById('searchInput');
  const hint = document.getElementById('searchHint');
  if (!input || !hint) return;
  input.addEventListener('input', () => {
    const query = input.value.trim();
    hint.textContent = query
      ? `Iskanje »${query}« bo delovalo, ko poveževa vsebine Koleda.`
      : 'Iskanje bomo povezali z vsebino Koleda.';
  });
}
