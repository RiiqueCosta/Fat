import { Plus } from 'lucide-react';

export default function FabButton({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 flex items-center gap-3 rounded-full bg-gradient-to-r from-orange-500 to-blue-600 px-6 py-4 text-lg font-semibold text-white shadow-soft"
    >
      <span className="rounded-full bg-white/20 p-2"><Plus /></span>
      {label}
    </button>
  );
}
