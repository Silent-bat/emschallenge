import { type ActionFunction } from "react-router";
import { getDB } from "~/db/getDB";
import { requireUser } from "~/utils/auth.server";

export const action: ActionFunction = async ({ request, params }) => {
  await requireUser(request);
  
  if (request.method !== 'PATCH') {
    return Response.json({ error: 'Method not allowed' }, { status: 405 });
  }

  const { timesheetId } = params;
  const data = await request.json();
  const { start_date, end_date } = data;

  if (!start_date || !end_date) {
    return Response.json({ error: 'Missing start_date or end_date' }, { status: 400 });
  }

  try {
    const db = await getDB();
    
    // Get the existing timesheet to preserve the time portions
    const existing = await db.get(
      "SELECT start_time, end_time FROM timesheets WHERE id = ?",
      [timesheetId]
    );
    
    if (!existing) {
      return Response.json({ error: 'Timesheet not found' }, { status: 404 });
    }

    // Extract the time portions from the existing timestamps
    const existingStartTime = existing.start_time.split(' ')[1] || '08:00:00';
    const existingEndTime = existing.end_time.split(' ')[1] || '17:00:00';

    // Combine new dates with existing times
    const newStartTime = `${start_date} ${existingStartTime}`;
    const newEndTime = `${end_date} ${existingEndTime}`;

    // Update the timesheet
    await db.run(
      'UPDATE timesheets SET start_time = ?, end_time = ? WHERE id = ?',
      [newStartTime, newEndTime, timesheetId]
    );

    return Response.json({ 
      success: true, 
      start_time: newStartTime, 
      end_time: newEndTime 
    });
  } catch (error) {
    console.error('Error updating timesheet:', error);
    return Response.json({ error: 'Failed to update timesheet' }, { status: 500 });
  }
};
