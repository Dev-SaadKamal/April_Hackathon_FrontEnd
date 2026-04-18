export default function StatCard({ icon, label, value, color = 'bg-indigo-50 text-indigo-600' }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg ${color} mb-4`}>
        {icon}
      </div>
      <p className="text-2xl font-bold text-[#0F172A]">{value}</p>
      <p className="text-sm text-gray-500 mt-1">{label}</p>
    </div>
  )
}