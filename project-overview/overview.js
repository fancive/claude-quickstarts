const header = document.querySelector('.site-header');
const updateHeader = () => header.toggleAttribute('data-scrolled', window.scrollY > 0);
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

const flow = document.querySelector('.flow');
const steps = [...flow.querySelectorAll('[role="tab"]')];
const panels = steps.map((step) => document.getElementById(step.getAttribute('aria-controls')));

function selectStep(currentStep) {
  steps.forEach((step, index) => {
    const active = step === currentStep;
    step.setAttribute('aria-selected', String(active));
    step.tabIndex = active ? 0 : -1;
    panels[index].hidden = !active;
  });
}

flow.addEventListener('click', (event) => {
  const step = event.target.closest('[role="tab"]');
  if (step) selectStep(step);
});

flow.addEventListener('keydown', (event) => {
  const index = steps.indexOf(event.target);
  if (index === -1) return;

  let next;
  switch (event.key) {
    case 'ArrowRight': next = (index + 1) % steps.length; break;
    case 'ArrowLeft': next = (index + steps.length - 1) % steps.length; break;
    case 'Home': next = 0; break;
    case 'End': next = steps.length - 1; break;
    default: return;
  }

  event.preventDefault();
  selectStep(steps[next]);
  steps[next].focus();
});

const filters = document.querySelector('.filters');
const groups = document.querySelectorAll('.example-group');

function filterExamples() {
  const category = filters.querySelector('input:checked').value;
  for (const group of groups) {
    group.hidden = category !== 'all' && group.dataset.category !== category;
  }
}

filters.addEventListener('change', filterExamples);
filterExamples();
filters.hidden = false;

const copyButton = document.querySelector('.copy-button');
const command = document.getElementById('clone-command');
const copyStatus = document.getElementById('copy-status');

copyButton.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(command.textContent);
    copyButton.textContent = '已复制';
    copyStatus.textContent = '安装命令已复制到剪贴板';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(command);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    copyButton.textContent = '请手动复制';
    copyStatus.textContent = '已选中安装命令，请使用系统快捷键复制';
  }
});

copyButton.hidden = false;
