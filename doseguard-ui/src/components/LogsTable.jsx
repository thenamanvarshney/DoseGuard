import { CheckCircle2, XCircle } from 'lucide-react';

const MOCK_LOGS = [
  {
    id: 1,
    medication: 'Lisinopril 10mg',
    time: '08:00 AM',
    date: 'Oct 24, 2023',
    compartment: 2,
    device: '00:1A:2B:3C:4D:5E',
    status: 'Taken',
  },
  {
    id: 2,
    medication: 'Metformin 500mg',
    time: '12:00 PM',
    date: 'Oct 24, 2023',
    compartment: 1,
    device: '00:1A:2B:3C:4D:5E',
    status: 'Missed',
  },
  {
    id: 3,
    medication: 'Atorvastatin 20mg',
    time: '08:00 PM',
    date: 'Oct 23, 2023',
    compartment: 3,
    device: 'AA:BB:CC:DD:EE:FF',
    status: 'Taken',
  },
  {
    id: 4,
    medication: 'Lisinopril 10mg',
    time: '08:00 AM',
    date: 'Oct 23, 2023',
    compartment: 2,
    device: '00:1A:2B:3C:4D:5E',
    status: 'Taken',
  },
];

export default function LogsTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider bg-white">Date & Time</th>
            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider bg-white">Medication</th>
            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider bg-white">Device / Comp</th>
            <th className="py-4 px-6 text-xs font-semibold text-slate-500 uppercase tracking-wider bg-white">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100 bg-white">
          {MOCK_LOGS.map((log) => (
            <tr key={log.id} className="hover:bg-slate-50/80 transition-colors">
              <td className="py-4 px-6 whitespace-nowrap">
                <div className="text-sm font-medium text-slate-900">{log.time}</div>
                <div className="text-xs text-slate-500 mt-0.5">{log.date}</div>
              </td>
              <td className="py-4 px-6 whitespace-nowrap">
                <div className="text-sm text-slate-800 font-medium">{log.medication}</div>
              </td>
              <td className="py-4 px-6 whitespace-nowrap">
                <div className="text-xs text-slate-600 font-mono bg-slate-100 px-2 py-1 rounded inline-block">{log.device}</div>
                <div className="text-xs text-slate-500 mt-1.5 font-medium">Compartment: <span className="text-slate-700">{log.compartment}</span></div>
              </td>
              <td className="py-4 px-6 whitespace-nowrap">
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border ${
                    log.status === 'Taken'
                      ? 'bg-green-50 text-green-700 border-green-200'
                      : 'bg-red-50 text-red-700 border-red-200'
                  }`}
                >
                  {log.status === 'Taken' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-green-600" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5 text-red-600" />
                  )}
                  {log.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
