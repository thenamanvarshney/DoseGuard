import { useState } from 'react';
import { CalendarDays, Activity } from 'lucide-react';
import ScheduleForm from '../components/ScheduleForm';
import LogsTable from '../components/LogsTable';

export default function Dashboard() {
  // Local state array to track newly submitted schedules
  const [schedules, setSchedules] = useState([]);

  const handleAddSchedule = (newSchedule) => {
    setSchedules([...schedules, newSchedule]);
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      {/* Header section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-1">Manage device schedules and track medication adherence.</p>
        </div>
        <div className="flex items-center gap-2 bg-white px-3 py-1.5 rounded-lg border border-slate-200 shadow-sm w-fit">
          <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse"></div>
          <span className="text-sm font-medium text-slate-600">IoT System Active</span>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 xl:gap-8">
        {/* Left Column: Form */}
        <div className="xl:col-span-1">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
              <div className="bg-blue-50 p-2 rounded-md">
                <CalendarDays className="h-5 w-5 text-blue-600" />
              </div>
              <h2 className="text-lg font-semibold text-slate-800">Add Schedule</h2>
            </div>
            <ScheduleForm onAddSchedule={handleAddSchedule} />
          </div>
        </div>

        {/* Right Column: Table */}
        <div className="xl:col-span-2">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-200 bg-slate-50/50 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-800">Adherence Logs</h2>
              <Activity className="h-5 w-5 text-slate-400" />
            </div>
            <LogsTable />
          </div>
        </div>
      </div>
    </div>
  );
}
