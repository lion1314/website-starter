// 生产环境：VITE_API_URL 指向 Railway 后端；本地：留空走 Vite 代理。
const BASE = import.meta.env.VITE_API_URL || '';

export async function getItems() {
  const res = await fetch(`${BASE}/api/items`);
  if (!res.ok) throw new Error('加载失败');
  return res.json();
}

export async function addItem(name) {
  const res = await fetch(`${BASE}/api/items`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name })
  });
  if (!res.ok) throw new Error('添加失败');
  return res.json();
}
