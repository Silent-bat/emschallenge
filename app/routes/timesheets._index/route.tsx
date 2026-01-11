import { useLoaderData, useSearchParams } from "react-router";
import { useState, useEffect } from "react";
import { getDB } from "~/db/getDB";
import { requireUser } from "~/utils/auth.server";
import '@schedule-x/theme-default/dist/index.css';

export async function loader({ request }: any) {
  await requireUser(request);
  const url = new URL(request.url);
  const search = url.searchParams.get("search") || "";
  const employeeFilter = url.searchParams.get("employee") || "";

  const db = await getDB();
  
  let query = `
    SELECT 
      timesheets.*, 
      employees.full_name, 
      employees.job_title
    FROM timesheets 
    JOIN employees ON timesheets.employee_id = employees.id
    WHERE 1=1
  `;
  const params: any[] = [];
  
  if (search) {
    query += " AND (employees.full_name LIKE ? OR timesheets.summary LIKE ?)";
    params.push(`%${search}%`, `%${search}%`);
  }
  
  if (employeeFilter) {
    query += " AND timesheets.employee_id = ?";
    params.push(employeeFilter);
  }
  
  query += " ORDER BY timesheets.start_time DESC";
  
  const timesheetsAndEmployees = await db.all(query, params);
  
  // Get all employees for filter dropdown
  const employees = await db.all("SELECT id, full_name FROM employees ORDER BY full_name");

  return { timesheetsAndEmployees, employees };
}

export default function TimesheetsPage() {
  const { timesheetsAndEmployees, employees } = useLoaderData<typeof loader>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isClient, setIsClient] = useState(false);
  const [CalendarComponent, setCalendarComponent] = useState<any>(null);
  
  const view = searchParams.get("view") || "table";
  const search = searchParams.get("search") || "";
  const employeeFilter = searchParams.get("employee") || "";

  useEffect(() => {
    setIsClient(true);
    
    // Dynamically import the calendar component
    import('~/components/CalendarClient').then((mod) => {
      setCalendarComponent(() => mod.CalendarClient);
    });
  }, []);

  const calendarEvents = timesheetsAndEmployees.map((timesheet: any) => ({
    id: timesheet.id.toString(),
    title: `${timesheet.full_name} - ${timesheet.job_title}`,
    start: timesheet.start_time,
    end: timesheet.end_time,
    description: timesheet.summary || 'No summary provided'
  }));

  const handleViewToggle = (newView: string) => {
    setSearchParams({ view: newView, search, employee: employeeFilter });
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setSearchParams({
      view,
      search: formData.get("search") as string,
      employee: employeeFilter
    });
  };

  const handleFilter = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSearchParams({
      view,
      search,
      employee: e.target.value
    });
  };

  const formatDateTime = (datetime: string) => {
    return new Date(datetime).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const calculateHours = (start: string, end: string) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const hours = (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60);
    return hours.toFixed(2);
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Timesheets</h1>
      
      {/* View Toggle */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button
          onClick={() => handleViewToggle('table')}
          style={{
            padding: '10px 20px',
            backgroundColor: view === 'table' ? '#007bff' : '#f8f9fa',
            color: view === 'table' ? 'white' : 'black',
            border: '1px solid #dee2e6',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Table View
        </button>
        <button
          onClick={() => handleViewToggle('calendar')}
          style={{
            padding: '10px 20px',
            backgroundColor: view === 'calendar' ? '#007bff' : '#f8f9fa',
            color: view === 'calendar' ? 'white' : 'black',
            border: '1px solid #dee2e6',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Calendar View
        </button>
      </div>

      {/* Search and Filter */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '20px', alignItems: 'center' }}>
        <form onSubmit={handleSearch} style={{ flex: 1 }}>
          <input
            type="text"
            name="search"
            placeholder="Search by employee name or summary..."
            defaultValue={search}
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </form>
        
        <select
          value={employeeFilter}
          onChange={handleFilter}
          style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        >
          <option value="">All Employees</option>
          {employees.map((employee: any) => (
            <option key={employee.id} value={employee.id}>
              {employee.full_name}
            </option>
          ))}
        </select>
      </div>

      {/* Table or Calendar View */}
      {view === 'table' ? (
        <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
          <thead>
            <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
              <th style={{ padding: '12px', textAlign: 'left' }}>Employee</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Start Time</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>End Time</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Hours</th>
              <th style={{ padding: '12px', textAlign: 'left' }}>Summary</th>
            </tr>
          </thead>
          <tbody>
            {timesheetsAndEmployees.map((timesheet: any) => (
              <tr key={timesheet.id} style={{ borderBottom: '1px solid #dee2e6' }}>
                <td style={{ padding: '12px' }}>
                  <a href={`/timesheets/${timesheet.id}`} style={{ color: '#007bff', textDecoration: 'none' }}>
                    {timesheet.full_name}
                  </a>
                </td>
                <td style={{ padding: '12px' }}>{formatDateTime(timesheet.start_time)}</td>
                <td style={{ padding: '12px' }}>{formatDateTime(timesheet.end_time)}</td>
                <td style={{ padding: '12px' }}>{calculateHours(timesheet.start_time, timesheet.end_time)}h</td>
                <td style={{ padding: '12px' }}>{timesheet.summary || '-'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div style={{ marginBottom: '20px' }}>
          {isClient && CalendarComponent ? (
            <CalendarComponent events={calendarEvents} />
          ) : (
            <div style={{ padding: '40px', textAlign: 'center', backgroundColor: '#f8f9fa', borderRadius: '8px' }}>
              Loading calendar...
            </div>
          )}
        </div>
      )}

      <hr style={{ margin: '30px 0' }} />
      <ul style={{ listStyle: 'none', padding: 0, display: 'flex', gap: '20px' }}>
        <li><a href="/timesheets/new" style={{ color: '#007bff', textDecoration: 'none' }}>+ New Timesheet</a></li>
        <li><a href="/employees" style={{ color: '#007bff', textDecoration: 'none' }}>Employees</a></li>
      </ul>
    </div>
  );
}
