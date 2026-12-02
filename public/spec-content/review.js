const dialog = document.querySelector('#image-dialog');
const expanded = document.querySelector('#expanded-image');
const imageTitle = document.querySelector('#image-title');
document.querySelector('#close-image').addEventListener('click', () => dialog.close());

for (const link of document.querySelectorAll('[data-zoom-title]')) {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !dialog.showModal) return;
    event.preventDefault();
    imageTitle.textContent = link.dataset.zoomTitle;
    expanded.alt = link.querySelector('img').alt;
    expanded.src = link.href;
    dialog.showModal();
  });
}

const form = document.querySelector('#decision-form');
const status = document.querySelector('#copy-status');
const manualCopy = document.querySelector('#manual-copy');
const manualLabel = document.querySelector('#manual-label');

form.addEventListener('input', () => {
  status.textContent = '';
  manualCopy.hidden = true;
  manualLabel.hidden = true;
});

form.addEventListener('submit', async event => {
  event.preventDefault();
  const options = new FormData(form);
  const notes = options.get('notes').trim();
  const lines = [
    '《大肥鱼异闻录》第一季｜v0.2 制作评审',
    `剧情定稿：${options.get('story')}`,
    `美术定调：${options.get('art')}`,
  ];
  if (notes) lines.push(`批注：${notes}`);
  lines.push(form.querySelector('input[data-hold]:checked')
    ? '请先按批注更新评审稿，再给我确认。'
    : '请按这版开始制作。');
  const confirmation = lines.join('\n');

  try {
    await navigator.clipboard.writeText(confirmation);
    status.textContent = '已复制。请粘贴回当前 Codex 对话。';
  } catch {
    manualCopy.value = confirmation;
    manualCopy.hidden = false;
    manualLabel.hidden = false;
    status.textContent = '确认单已生成。请复制下方内容并发回对话。';
    manualCopy.focus();
    manualCopy.select();
  }
});
