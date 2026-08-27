import { useState } from 'react';
import { Plus } from 'lucide-react';

export default function ScheduleForm({ onAddSchedule }) {
  const [formData, setFormData] = useState({
    medicationName: '',
    time: '',
    compartmentId: '',
    deviceMac: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.medicationName || !formData.time || !formData.compartmentId || !formData.deviceMac) return;

    onAddSchedule({
      ...formData,
      id: Date.now() // Simple mock ID
    });

    // Reset form
    setFormData({
      medicationName: '',
      time: '',
      compartmentId: '',
      deviceMac: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="medicationName" className="block text-sm font-medium text-slate-700 mb-1.5">
          Medication Name
        </label>
        <input
          type="text"
          id="medicationName"
          name="medicationName"
          value={formData.medicationName}
          onChange={handleChange}
          className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-slate-400 text-sm"
          placeholder="e.g. Lisinopril 10mg"
          required
        />
      </div>

      <div>
        <label htmlFor="time" className="block text-sm font-medium text-slate-700 mb-1.5">
          Time
        </label>
        <input
          type="time"
          id="time"
          name="time"
          value={formData.time}
          onChange={handleChange}
          className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all text-slate-700 text-sm"
          required
        />
      </div>

      <div>
        <label htmlFor="compartmentId" className="block text-sm font-medium text-slate-700 mb-1.5">
          Compartment ID (1-10)
        </label>
        <input
          type="number"
          id="compartmentId"
          name="compartmentId"
          min="1"
          max="10"
          value={formData.compartmentId}
          onChange={handleChange}
          className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-slate-400 text-sm"
          placeholder="Enter compartment number"
          required
        />
      </div>

      <div>
        <label htmlFor="deviceMac" className="block text-sm font-medium text-slate-700 mb-1.5">
          Device MAC ID
        </label>
        <input
          type="text"
          id="deviceMac"
          name="deviceMac"
          value={formData.deviceMac}
          onChange={handleChange}
          className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all placeholder:text-slate-400 font-mono text-sm uppercase"
          placeholder="00:1A:2B:3C:4D:5E"
          pattern="^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$"
          title="Format must be valid MAC address (e.g. 00:1A:2B:3C:4D:5E)"
          required
        />
      </div>

      <button
        type="submit"
        className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2.5 px-4 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all flex items-center justify-center gap-2"
      >
        <Plus className="h-4 w-4" />
        Add to Schedule
      </button>
    </form>
  );
}
