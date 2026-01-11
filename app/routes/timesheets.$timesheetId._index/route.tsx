import { useLoaderData, redirect, type ActionFunction } from "react-router";
import { getDB } from "~/db/getDB";
import { TimesheetForm } from "~/components/TimesheetForm";
import { requireUser } from "~/utils/auth.server";

export async function loader({ params, request }: any) {
  await requireUser(request);
  const db = await getDB();
  const timesheet = await db.get(
    "SELECT * FROM timesheets WHERE id = ?",
    [params.timesheetId]
  );
  
  if (!timesheet) {
    throw new Response("Timesheet not found", { status: 404 });
  }
  
  const employees = await db.all('SELECT id, full_name, job_title FROM employees ORDER BY full_name');
  
  return { timesheet, employees };
}

export const action: ActionFunction = async ({ request, params }) => {
  await requireUser(request);
  const formData = await request.formData();
  const employee_id = formData.get("employee_id");
  const start_time = formData.get("start_time");
  const end_time = formData.get("end_time");
  const summary = formData.get("summary") || null;

  // Convert datetime-local format to SQLite datetime format
  const start_datetime = start_time ? (start_time as string).replace('T', ' ') + ':00' : null;
  const end_datetime = end_time ? (end_time as string).replace('T', ' ') + ':00' : null;

  // Validation: end time must be after start time
  if (start_datetime && end_datetime && new Date(end_datetime) <= new Date(start_datetime)) {
    throw new Response("End time must be after start time", { status: 400 });
  }

  const db = await getDB();
  await db.run(
    'UPDATE timesheets SET employee_id = ?, start_time = ?, end_time = ?, summary = ? WHERE id = ?',
    [employee_id, start_datetime, end_datetime, summary, params.timesheetId]
  );

  return redirect("/timesheets");
}

export default function TimesheetPage() {
  const { timesheet, employees } = useLoaderData<typeof loader>();
  
  return (
    <div style={{ padding: '20px' }}>
      <h1>Update Timesheet</h1>
      <TimesheetForm timesheet={timesheet} employees={employees} />
      <hr style={{ margin: '30px 0' }} />
      <ul style={{ listStyle: 'none', padding: 0, display: 'flex', gap: '20px' }}>
        <li><a href="/timesheets" style={{ color: '#007bff', textDecoration: 'none' }}>← Back to Timesheets</a></li>
        <li><a href="/timesheets/new" style={{ color: '#007bff', textDecoration: 'none' }}>New Timesheet</a></li>
        <li><a href="/employees/" style={{ color: '#007bff', textDecoration: 'none' }}>Employees</a></li>
      </ul>
    </div>
  );
}
