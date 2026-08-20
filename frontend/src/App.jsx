import { useEffect, useState } from 'react';
import { getItems, addItem } from './api.js';

export default function App() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState('');
  const [err, setErr] = useState('');

  async function load() {
    try {
      setItems(await getItems());
      setErr('');
    } catch (e) {
      setErr(e.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function submit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await addItem(name.trim());
      setName('');
      await load();
    } catch (e) {
      setErr(e.message);
    }
  }

  return (
    <div className="app">
      <h1>我的站点 · 起步模板</h1>
      <p className="sub">前端 Vite + React · 后端 Node / Express + SQLite</p>

      <form onSubmit={submit} className="row">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="输入名称，例如「项目 A」"
        />
        <button type="submit">添加</button>
      </form>

      {err && <p className="err">{err}</p>}

      <ul>
        {items.map((it) => (
          <li key={it.id}>
            <b>#{it.id}</b>
            <span className="name">{it.name}</span>
            <span className="time">{it.created_at}</span>
          </li>
        ))}
        {items.length === 0 && !err && <li className="empty">还没有数据，添加一条试试</li>}
      </ul>
    </div>
  );
}
