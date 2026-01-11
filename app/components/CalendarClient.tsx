import { useCalendarApp, ScheduleXCalendar } from '@schedule-x/react';
import { createViewDay, createViewWeek, createViewMonthGrid } from '@schedule-x/calendar';
import { createEventsServicePlugin } from '@schedule-x/events-service';
import { createDragAndDropPlugin } from '@schedule-x/drag-and-drop';
import { useState } from 'react';
import * as React from 'react';
import 'temporal-polyfill/global';

interface CalendarClientProps {
  events: any[];
}

export function CalendarClient({ events }: CalendarClientProps) {
  // @ts-ignore - Temporal is from polyfill
  const Temporal = globalThis.Temporal;
  
  const [eventsService] = useState(() => createEventsServicePlugin());

  const temporalEvents = events.map(event => {
    let startISO = event.start;
    let endISO = event.end;
    
    if (startISO.includes(' ')) {
      startISO = startISO.replace(' ', 'T');
    }
    if (endISO.includes(' ')) {
      endISO = endISO.replace(' ', 'T');
    }
    
    startISO = startISO.split('[')[0];
    endISO = endISO.split('[')[0];
    
    const timeZone = Temporal.Now.timeZoneId();
    
    return {
      id: event.id,
      title: event.title,
      start: Temporal.ZonedDateTime.from(`${startISO}[${timeZone}]`),
      end: Temporal.ZonedDateTime.from(`${endISO}[${timeZone}]`),
    };
  });

  const calendar = useCalendarApp({
    views: [createViewDay(), createViewWeek(), createViewMonthGrid()],
    defaultView: 'week',
    events: [],
    plugins: [eventsService, createDragAndDropPlugin()],
    callbacks: {
      onEventUpdate: async (updatedEvent) => {
        const startStr = updatedEvent.start.toString();
        const endStr = updatedEvent.end.toString();
        
        try {
          await fetch(`/api/timesheets/${updatedEvent.id}`, {
            method: 'PATCH',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              start_date: startStr,
              end_date: endStr,
            }),
          });
        } catch (error) {
          console.error('Failed to update timesheet:', error);
        }
      },
      onEventClick: (calendarEvent) => {
        window.location.href = `/timesheets/${calendarEvent.id}`;
      },
    },
  });

  React.useEffect(() => {
    temporalEvents.forEach(event => {
      eventsService.add(event);
    });
  }, []);

  return <ScheduleXCalendar calendarApp={calendar} />;
}
