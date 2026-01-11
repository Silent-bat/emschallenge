import { Form } from "react-router";

interface TimesheetFormProps {
  timesheet?: any;
  employees: any[];
  actionUrl?: string;
}

export function TimesheetForm({ timesheet, employees, actionUrl }: TimesheetFormProps) {
  const isUpdate = !!timesheet;

  return (
    <Form method="post" action={actionUrl} style={{ maxWidth: '600px', margin: '0 auto' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <label htmlFor="employee_id" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Employee *
          </label>
          <select
            name="employee_id"
            id="employee_id"
            defaultValue={timesheet?.employee_id || ''}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          >
            <option value="">Select Employee</option>
            {employees.map((employee: any) => (
              <option key={employee.id} value={employee.id}>
                {employee.full_name} - {employee.job_title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="start_time" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Start Time *
          </label>
          <input
            type="datetime-local"
            name="start_time"
            id="start_time"
            defaultValue={timesheet?.start_time?.replace(' ', 'T') || ''}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>

        <div>
          <label htmlFor="end_time" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            End Time *
          </label>
          <input
            type="datetime-local"
            name="end_time"
            id="end_time"
            defaultValue={timesheet?.end_time?.replace(' ', 'T') || ''}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <small style={{ color: '#666' }}>Must be after start time</small>
        </div>

        <div>
          <label htmlFor="summary" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Summary
          </label>
          <textarea
            name="summary"
            id="summary"
            defaultValue={timesheet?.summary || ''}
            rows={4}
            placeholder="Describe the work done during this period..."
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px', resize: 'vertical' }}
          />
        </div>

        <div>
          <button
            type="submit"
            style={{
              padding: '10px 20px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '16px'
            }}
          >
            {isUpdate ? 'Update Timesheet' : 'Create Timesheet'}
          </button>
        </div>
      </div>
    </Form>
  );
}
