const saveButton = document.querySelector('.save-button');
const saveDialog = document.querySelector('.save-dialog');

saveButton.addEventListener('click', () => saveDialog.showModal());
saveDialog.addEventListener('close', () => saveButton.focus());

document.querySelectorAll('.card').forEach((card) => {
  const icon = card.querySelector('.like-icon');
  const buttons = card.querySelectorAll('.card__icon-button, .card__like-button');
  const syncPressed = () => {
    const pressed = String(icon.classList.contains('is-liked'));
    buttons.forEach((button) => button.setAttribute('aria-pressed', pressed));
  };
  new MutationObserver(syncPressed).observe(icon, { attributes: true, attributeFilter: ['class'] });
});
