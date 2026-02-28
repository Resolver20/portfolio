import { useEffect, useMemo, useState } from 'react';
import './Tenure.css';

function daysInUtcMonth(year, monthIndex) {
  return new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
}

function getElapsedYMD(start, now) {
  let years = now.getUTCFullYear() - start.getUTCFullYear();
  let months = now.getUTCMonth() - start.getUTCMonth();
  let days = now.getUTCDate() - start.getUTCDate();

  if (days < 0) {
    const prevMonthIndex = (now.getUTCMonth() - 1 + 12) % 12;
    const prevMonthYear = prevMonthIndex === 11 ? now.getUTCFullYear() - 1 : now.getUTCFullYear();
    days += daysInUtcMonth(prevMonthYear, prevMonthIndex);
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  return { years, months, days };
}

function formatDhms(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const days = Math.floor(totalSeconds / (24 * 3600));
  const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad2 = (n) => String(n).padStart(2, '0');
  return `${days}d ${pad2(hours)}h ${pad2(minutes)}m ${pad2(seconds)}s`;
}

export default function Tenure({ startUtc, label = 'Time at Oracle' }) {
  const start = useMemo(() => new Date(startUtc), [startUtc]);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);

  const elapsed = getElapsedYMD(start, now);
  const elapsedMs = now.getTime() - start.getTime();

  return (
    <div className="tenure">
      <span className="tenure-label">{label}</span>
      <span className="tenure-main">
        {elapsed.years}y {elapsed.months}m {elapsed.days}d
      </span>
      <span className="tenure-sub">Live: {formatDhms(elapsedMs)}</span>
    </div>
  );
}

