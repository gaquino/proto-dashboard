import { useState } from 'react';
import { Clock, Plus, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

interface TimeSlot {
  from: string;
  to: string;
}

interface DaySchedule {
  day: string;
  short: string;
  isOpen: boolean;
  slots: TimeSlot[];
}

const initialSchedule: DaySchedule[] = [
  { day: 'Monday', short: 'Mon', isOpen: true, slots: [{ from: '9:00 AM', to: '10:00 PM' }] },
  { day: 'Tuesday', short: 'Tue', isOpen: true, slots: [{ from: '9:00 AM', to: '10:00 PM' }] },
  { day: 'Wednesday', short: 'Wed', isOpen: true, slots: [{ from: '9:00 AM', to: '10:00 PM' }] },
  { day: 'Thursday', short: 'Thu', isOpen: true, slots: [{ from: '9:00 AM', to: '10:00 PM' }] },
  { day: 'Friday', short: 'Fri', isOpen: true, slots: [{ from: '9:00 AM', to: '12:00 AM' }] },
  { day: 'Saturday', short: 'Sat', isOpen: true, slots: [{ from: '11:00 AM', to: '12:00 AM' }] },
  { day: 'Sunday', short: 'Sun', isOpen: true, slots: [{ from: '11:00 AM', to: '10:00 PM' }] },
];

const timeOptions = [
  '6:00 AM', '6:30 AM', '7:00 AM', '7:30 AM', '8:00 AM', '8:30 AM',
  '9:00 AM', '9:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '4:30 PM', '5:00 PM', '5:30 PM',
  '6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM',
  '9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM', '11:00 PM', '11:30 PM',
  '12:00 AM',
];

const todayIndex = new Date().getDay();
const dayIndexMap: Record<string, number> = {
  Sunday: 0, Monday: 1, Tuesday: 2, Wednesday: 3,
  Thursday: 4, Friday: 5, Saturday: 6,
};

export default function BusinessHoursCard() {
  const [schedule, setSchedule] = useState(initialSchedule);
  const [expandedDay, setExpandedDay] = useState<string | null>(null);

  const toggleOpen = (day: string) => {
    setSchedule((prev) =>
      prev.map((d) => d.day === day ? { ...d, isOpen: !d.isOpen } : d)
    );
  };

  const updateSlot = (day: string, slotIndex: number, field: 'from' | 'to', value: string) => {
    setSchedule((prev) =>
      prev.map((d) =>
        d.day === day
          ? { ...d, slots: d.slots.map((s, i) => i === slotIndex ? { ...s, [field]: value } : s) }
          : d
      )
    );
  };

  const addSlot = (day: string) => {
    setSchedule((prev) =>
      prev.map((d) =>
        d.day === day
          ? { ...d, slots: [...d.slots, { from: '12:00 PM', to: '5:00 PM' }] }
          : d
      )
    );
  };

  const removeSlot = (day: string, slotIndex: number) => {
    setSchedule((prev) =>
      prev.map((d) =>
        d.day === day
          ? { ...d, slots: d.slots.filter((_, i) => i !== slotIndex) }
          : d
      )
    );
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-center gap-2 mb-5">
        <div className="p-2 bg-emerald-50 rounded-lg">
          <Clock size={18} className="text-emerald-600" />
        </div>
        <h3 className="text-sm font-semibold text-gray-900">Business Hours</h3>
      </div>

      <div className="space-y-1">
        {schedule.map((d) => {
          const isToday = dayIndexMap[d.day] === todayIndex;
          const isExpanded = expandedDay === d.day;

          return (
            <div
              key={d.day}
              className={`rounded-lg transition-colors ${isToday ? 'bg-emerald-50/60' : ''}`}
            >
              {/* Compact row */}
              <div
                className="flex items-center gap-3 px-3 py-2.5 cursor-pointer hover:bg-gray-50 rounded-lg"
                onClick={() => setExpandedDay(isExpanded ? null : d.day)}
              >
                {/* Day name */}
                <div className="w-10 flex-shrink-0">
                  <span className={`text-xs font-semibold ${isToday ? 'text-emerald-700' : 'text-gray-700'}`}>
                    {d.short}
                  </span>
                </div>

                {/* Status toggle */}
                <button
                  onClick={(e) => { e.stopPropagation(); toggleOpen(d.day); }}
                  className={`px-2 py-0.5 rounded-full text-[10px] font-semibold tracking-wide uppercase transition-colors ${
                    d.isOpen
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {d.isOpen ? 'Open' : 'Closed'}
                </button>

                {/* Time slot pills */}
                <div className="flex-1 flex items-center gap-2 overflow-hidden">
                  {d.isOpen ? (
                    d.slots.map((slot, i) => (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-gray-100 rounded-md text-xs text-gray-600 flex-shrink-0"
                      >
                        <span className="font-medium">{slot.from}</span>
                        <span className="text-gray-300">—</span>
                        <span className="font-medium">{slot.to}</span>
                      </span>
                    ))
                  ) : (
                    <span className="text-xs text-gray-400 italic">No hours</span>
                  )}
                </div>

                {/* Today badge */}
                {isToday && (
                  <span className="px-2 py-0.5 bg-emerald-600 text-white text-[10px] font-semibold rounded-full flex-shrink-0">
                    Today
                  </span>
                )}

                {/* Expand toggle */}
                <div className="text-gray-300 flex-shrink-0">
                  {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </div>
              </div>

              {/* Expanded edit view */}
              {isExpanded && d.isOpen && (
                <div className="px-3 pb-3 pt-1 ml-13">
                  <div className="space-y-2">
                    {d.slots.map((slot, slotIndex) => (
                      <div key={slotIndex} className="flex items-center gap-2">
                        <select
                          value={slot.from}
                          onChange={(e) => updateSlot(d.day, slotIndex, 'from', e.target.value)}
                          className="px-2 py-1.5 text-xs bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400"
                        >
                          {timeOptions.map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                        <span className="text-xs text-gray-400">to</span>
                        <select
                          value={slot.to}
                          onChange={(e) => updateSlot(d.day, slotIndex, 'to', e.target.value)}
                          className="px-2 py-1.5 text-xs bg-white border border-gray-200 rounded-lg focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400"
                        >
                          {timeOptions.map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                        {d.slots.length > 1 && (
                          <button
                            onClick={() => removeSlot(d.day, slotIndex)}
                            className="p-1 text-gray-300 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={13} />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => addSlot(d.day)}
                    className="mt-2 flex items-center gap-1 text-xs text-emerald-600 hover:text-emerald-700 font-medium"
                  >
                    <Plus size={12} />
                    Add time slot
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
