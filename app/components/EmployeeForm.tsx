import { Form } from "react-router";

interface EmployeeFormProps {
  employee?: any;
  actionUrl?: string;
}

export function EmployeeForm({ employee, actionUrl }: EmployeeFormProps) {
  const isUpdate = !!employee;

  return (
    <Form method="post" action={actionUrl} encType="multipart/form-data" style={{ maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        {/* Personal Information */}
        <div style={{ gridColumn: '1 / -1' }}>
          <h2>Personal Information</h2>
        </div>
        
        <div>
          <label htmlFor="full_name" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Full Name *
          </label>
          <input
            type="text"
            name="full_name"
            id="full_name"
            defaultValue={employee?.full_name || ''}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>

        <div>
          <label htmlFor="email" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Email *
          </label>
          <input
            type="email"
            name="email"
            id="email"
            defaultValue={employee?.email || ''}
            required
            pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>

        <div>
          <label htmlFor="phone_number" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Phone Number
          </label>
          <input
            type="tel"
            name="phone_number"
            id="phone_number"
            defaultValue={employee?.phone_number || ''}
            pattern="[+]?[0-9\-\s()]*"
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>

        <div>
          <label htmlFor="date_of_birth" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Date of Birth *
          </label>
          <input
            type="date"
            name="date_of_birth"
            id="date_of_birth"
            defaultValue={employee?.date_of_birth || ''}
            required
            max={new Date(new Date().setFullYear(new Date().getFullYear() - 18)).toISOString().split('T')[0]}
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <small style={{ color: '#666' }}>Must be at least 18 years old</small>
        </div>

        {/* Professional Information */}
        <div style={{ gridColumn: '1 / -1', marginTop: '20px' }}>
          <h2>Professional Information</h2>
        </div>

        <div>
          <label htmlFor="job_title" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Job Title *
          </label>
          <input
            type="text"
            name="job_title"
            id="job_title"
            defaultValue={employee?.job_title || ''}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>

        <div>
          <label htmlFor="department" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Department *
          </label>
          <select
            name="department"
            id="department"
            defaultValue={employee?.department || ''}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          >
            <option value="">Select Department</option>
            <option value="Engineering">Engineering</option>
            <option value="Product">Product</option>
            <option value="Design">Design</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
          </select>
        </div>

        <div>
          <label htmlFor="salary" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Salary *
          </label>
          <input
            type="number"
            name="salary"
            id="salary"
            defaultValue={employee?.salary || ''}
            required
            min="30000"
            step="1000"
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <small style={{ color: '#666' }}>Minimum wage: $30,000</small>
        </div>

        <div>
          <label htmlFor="start_date" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Start Date *
          </label>
          <input
            type="date"
            name="start_date"
            id="start_date"
            defaultValue={employee?.start_date || ''}
            required
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>

        <div>
          <label htmlFor="end_date" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            End Date
          </label>
          <input
            type="date"
            name="end_date"
            id="end_date"
            defaultValue={employee?.end_date || ''}
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </div>

        {/* File Uploads */}
        <div style={{ gridColumn: '1 / -1', marginTop: '20px' }}>
          <h2>Documents & Photo</h2>
        </div>

        <div>
          <label htmlFor="photo" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Employee Photo
          </label>
          {employee?.photo_path && (
            <div style={{ marginBottom: '10px' }}>
              <img 
                src={employee.photo_path} 
                alt={employee.full_name}
                style={{ width: '100px', height: '100px', objectFit: 'cover', borderRadius: '8px' }}
              />
            </div>
          )}
          <input
            type="file"
            name="photo"
            id="photo"
            accept="image/*"
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <small style={{ color: '#666' }}>Accepted formats: JPG, PNG, GIF (max 5MB)</small>
        </div>

        <div>
          <label htmlFor="documents" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Documents (CV, ID, etc.)
          </label>
          {employee?.documents && JSON.parse(employee.documents).length > 0 && (
            <div style={{ marginBottom: '10px' }}>
              <strong>Current documents:</strong>
              <ul style={{ marginTop: '5px' }}>
                {JSON.parse(employee.documents).map((doc: string, idx: number) => (
                  <li key={idx}>
                    <a href={doc} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff' }}>
                      {doc.split('/').pop()}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <input
            type="file"
            name="documents"
            id="documents"
            multiple
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
          <small style={{ color: '#666' }}>Accepted formats: PDF, DOC, DOCX, images (max 10MB each)</small>
        </div>

        {/* Submit Button */}
        <div style={{ gridColumn: '1 / -1', marginTop: '20px' }}>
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
            {isUpdate ? 'Update Employee' : 'Create Employee'}
          </button>
        </div>
      </div>
    </Form>
  );
}
