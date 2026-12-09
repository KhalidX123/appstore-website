document.querySelector('form').addEventListener('submit', event => {
  event.preventDefault();
  const name = new FormData(event.currentTarget).get('name').trim();
  document.querySelector('[role=status]').textContent = 'Thanks, ' + name + '! Your demo message was validated. No email was sent.';
});
