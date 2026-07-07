'use client';

import { useState } from 'react';
import { Dices } from 'lucide-react';

export default function StudySchedule() {
  const [subjects] = useState(['Math', 'Science', 'History', 'English', 'Art', 'Music', 'PE']);
  const [schedule, setSchedule] = useState<Record<string, string[]>>({
    Monday: ['Math', 'Science'],
    Tuesday: ['History', 'English'],
    Wednesday: ['Math', 'Art'],
    Thursday: ['Science', 'Music'],
    Friday: ['History', 'PE'],
  });
  const [hoursPerDay, setHoursPerDay] = useState(2);
  const [selectedDay, setSelectedDay] = useState('Monday');

  const days = Object.keys(schedule);

  const toggleSubject = (day: string, subject: string) => {
    const current = schedule[day] || [];
    const updated = current.includes(subject)
      ? current.filter((s) => s !== subject)
      : [...current, subject];
    setSchedule({ ...schedule, [day]: updated });
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {days.map((day) => (
          <button
            key={day}
            onClick={() => setSelectedDay(day)}
            className={`px-4 py-2 rounded-lg whitespace-nowrap ${
              selectedDay === day ? 'bg-cyan-500 text-white' : 'bg-muted'
            }`}
          >
            {day}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {subjects.map((subject) => (
          <button
            key={subject}
            onClick={() => toggleSubject(selectedDay, subject)}
            className={`p-4 rounded-lg border-2 transition-colors ${
              schedule[selectedDay]?.includes(subject)
                ? 'bg-cyan-100 border-cyan-500 dark:bg-cyan-950/30'
                : 'bg-muted/50 border-transparent'
            }`}
          >
            <span className="font-medium">{subject}</span>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-7 gap-2">
        {days.map((day) => (
          <div key={day} className="text-center">
            <p className="text-sm font-medium mb-2">{day}</p>
            <div className="bg-muted/50 rounded-lg p-2 min-h-[100px]">
              {schedule[day].map((s, i) => (
                <span
                  key={i}
                  className="inline-block bg-cyan-500 text-white text-xs px-2 py-1 rounded m-0.5"
                >
                  {s}
                </span>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {schedule[day].length * hoursPerDay / 2}h
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
