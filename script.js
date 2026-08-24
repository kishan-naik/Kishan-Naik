const tabs = document.querySelectorAll('.tab-button');
const panels = document.querySelectorAll('.tab-panel');

for (const tab of tabs) {
  tab.addEventListener('click', () => {
    const targetId = tab.getAttribute('data-target');

    tabs.forEach((item) => item.classList.remove('active'));
    panels.forEach((panel) => panel.classList.remove('active'));

    tab.classList.add('active');
    document.getElementById(targetId)?.classList.add('active');
  });
}

const fileInput = document.getElementById('resume-file');
const fileLabel = document.getElementById('file-name');

fileInput?.addEventListener('change', () => {
  if (fileInput.files && fileInput.files[0]) {
    fileLabel.textContent = `Selected file: ${fileInput.files[0].name}`;
  } else {
    fileLabel.textContent = 'No file chosen yet.';
  }
});
