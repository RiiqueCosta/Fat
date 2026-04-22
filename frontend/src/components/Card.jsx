export default function Card({ title, value, subtitle, children }) {
  return (
    <div className="rounded-3xl bg-white p-5 shadow-soft">
      {title && <p className="text-sm font-medium text-slate-500">{title}</p>}
      {value && <h3 className="mt-2 text-3xl font-bold">{value}</h3>}
      {subtitle && <p className="mt-1 text-sm text-slate-400">{subtitle}</p>}
      {children}
    </div>
  );
}
