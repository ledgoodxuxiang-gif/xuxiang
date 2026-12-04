(() => {
  const button = document.querySelector('.copy-template');
  const field = document.querySelector('.copy-fallback');
  const status = document.querySelector('.copy-status');
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(field.value);
      field.hidden = true;
      status.textContent = 'Inquiry and email address copied.';
    } catch {
      field.hidden = false;
      field.focus();
      field.select();
      status.textContent = 'Select and copy the inquiry below.';
    }
  });
})();
