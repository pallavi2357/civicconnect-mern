import { useEffect, useState } from 'react';

let pushFn = null;
export function toast(message, type = 'info') {
  pushFn?.({ id: Date.now() + Math.random(), message, type });
}

export default function Toaster() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    pushFn = (item) => {
      setItems((xs) => [...xs, item]);
      setTimeout(() => setItems((xs) => xs.filter((x) => x.id !== item.id)), 3500);
    };
    return () => { pushFn = null; };
  }, []);
  return (
    <div className="toaster" role="status" aria-live="polite">
      {items.map((t) => (
        <div key={t.id} className={`toast toast--${t.type}`}>{t.message}</div>
      ))}
    </div>
  );
}
