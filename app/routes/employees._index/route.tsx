import { useLoaderData, useSearchParams } from "react-router";
import { getDB } from "~/db/getDB";
import { requireUser } from "~/utils/auth.server";

export async function loader({ request }: any) {
  await requireUser(request);
  const url = new URL(request.url);
  const search = url.searchParams.get("search") || "";
  const sortBy = url.searchParams.get("sortBy") || "full_name";
  const sortOrder = url.searchParams.get("sortOrder") || "ASC";
  const department = url.searchParams.get("department") || "";
  const page = parseInt(url.searchParams.get("page") || "1");
  const pageSize = 10;
  const offset = (page - 1) * pageSize;

  const db = await getDB();
  
  let query = "SELECT * FROM employees WHERE 1=1";
  const params: any[] = [];
  
  if (search) {
    query += " AND (full_name LIKE ? OR email LIKE ? OR job_title LIKE ?)";
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  
  if (department) {
    query += " AND department = ?";
    params.push(department);
  }
  
  query += ` ORDER BY ${sortBy} ${sortOrder}`;
  query += ` LIMIT ? OFFSET ?`;
  params.push(pageSize, offset);
  
  const employees = await db.all(query, params);
  
  // Get total count for pagination
  let countQuery = "SELECT COUNT(*) as total FROM employees WHERE 1=1";
  const countParams: any[] = [];
  
  if (search) {
    countQuery += " AND (full_name LIKE ? OR email LIKE ? OR job_title LIKE ?)";
    countParams.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  
  if (department) {
    countQuery += " AND department = ?";
    countParams.push(department);
  }
  
  const { total } = await db.get(countQuery, countParams);
  const totalPages = Math.ceil(total / pageSize);
  
  // Get unique departments for filter
  const departments = await db.all("SELECT DISTINCT department FROM employees ORDER BY department");

  return { employees, totalPages, currentPage: page, departments };
}

export default function EmployeesPage() {
  const { employees, totalPages, currentPage, departments } = useLoaderData<typeof loader>();
  const [searchParams, setSearchParams] = useSearchParams();
  
  const search = searchParams.get("search") || "";
  const sortBy = searchParams.get("sortBy") || "full_name";
  const sortOrder = searchParams.get("sortOrder") || "ASC";
  const department = searchParams.get("department") || "";

  const handleSort = (field: string) => {
    const newOrder = sortBy === field && sortOrder === "ASC" ? "DESC" : "ASC";
    setSearchParams({
      search,
      sortBy: field,
      sortOrder: newOrder,
      department,
      page: "1"
    });
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    setSearchParams({
      search: formData.get("search") as string,
      sortBy,
      sortOrder,
      department,
      page: "1"
    });
  };

  const handleFilter = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSearchParams({
      search,
      sortBy,
      sortOrder,
      department: e.target.value,
      page: "1"
    });
  };

  return (
    <div style={{ padding: '20px' }}>
      <h1>Employees</h1>
      
      {/* Search and Filter */}
      <div style={{ marginBottom: '20px', display: 'flex', gap: '20px', alignItems: 'center' }}>
        <form onSubmit={handleSearch} style={{ flex: 1 }}>
          <input
            type="text"
            name="search"
            placeholder="Search by name, email, or job title..."
            defaultValue={search}
            style={{ width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
          />
        </form>
        
        <select
          value={department}
          onChange={handleFilter}
          style={{ padding: '8px', border: '1px solid #ccc', borderRadius: '4px' }}
        >
          <option value="">All Departments</option>
          {departments.map((dept: any) => (
            <option key={dept.department} value={dept.department}>
              {dept.department}
            </option>
          ))}
        </select>
      </div>

      {/* Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '20px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f8f9fa', borderBottom: '2px solid #dee2e6' }}>
            <th style={{ padding: '12px', textAlign: 'left', cursor: 'pointer' }} onClick={() => handleSort('full_name')}>
              Name {sortBy === 'full_name' && (sortOrder === 'ASC' ? '↑' : '↓')}
            </th>
            <th style={{ padding: '12px', textAlign: 'left', cursor: 'pointer' }} onClick={() => handleSort('email')}>
              Email {sortBy === 'email' && (sortOrder === 'ASC' ? '↑' : '↓')}
            </th>
            <th style={{ padding: '12px', textAlign: 'left', cursor: 'pointer' }} onClick={() => handleSort('job_title')}>
              Job Title {sortBy === 'job_title' && (sortOrder === 'ASC' ? '↑' : '↓')}
            </th>
            <th style={{ padding: '12px', textAlign: 'left', cursor: 'pointer' }} onClick={() => handleSort('department')}>
              Department {sortBy === 'department' && (sortOrder === 'ASC' ? '↑' : '↓')}
            </th>
            <th style={{ padding: '12px', textAlign: 'left', cursor: 'pointer' }} onClick={() => handleSort('salary')}>
              Salary {sortBy === 'salary' && (sortOrder === 'ASC' ? '↑' : '↓')}
            </th>
          </tr>
        </thead>
        <tbody>
          {employees.map((employee: any) => (
            <tr key={employee.id} style={{ borderBottom: '1px solid #dee2e6' }}>
              <td style={{ padding: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {employee.photo_path ? (
                    <img 
                      src={employee.photo_path} 
                      alt={employee.full_name}
                      style={{ width: '40px', height: '40px', objectFit: 'cover', borderRadius: '50%' }}
                    />
                  ) : (
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: '#e9ecef', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '14px', fontWeight: 'bold', color: '#6c757d' }}>
                      {employee.full_name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <a href={`/employees/${employee.id}`} style={{ color: '#007bff', textDecoration: 'none' }}>
                    {employee.full_name}
                  </a>
                </div>
              </td>
              <td style={{ padding: '12px' }}>{employee.email}</td>
              <td style={{ padding: '12px' }}>{employee.job_title}</td>
              <td style={{ padding: '12px' }}>{employee.department}</td>
              <td style={{ padding: '12px' }}>${employee.salary.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      {totalPages > 1 && (
        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', marginBottom: '20px' }}>
          {currentPage > 1 && (
            <a
              href={`?search=${search}&sortBy=${sortBy}&sortOrder=${sortOrder}&department=${department}&page=${currentPage - 1}`}
              style={{ padding: '8px 12px', border: '1px solid #007bff', borderRadius: '4px', textDecoration: 'none', color: '#007bff' }}
            >
              Previous
            </a>
          )}
          <span style={{ padding: '8px 12px' }}>
            Page {currentPage} of {totalPages}
          </span>
          {currentPage < totalPages && (
            <a
              href={`?search=${search}&sortBy=${sortBy}&sortOrder=${sortOrder}&department=${department}&page=${currentPage + 1}`}
              style={{ padding: '8px 12px', border: '1px solid #007bff', borderRadius: '4px', textDecoration: 'none', color: '#007bff' }}
            >
              Next
            </a>
          )}
        </div>
      )}

      <hr style={{ margin: '30px 0' }} />
      <ul style={{ listStyle: 'none', padding: 0, display: 'flex', gap: '20px' }}>
        <li><a href="/employees/new" style={{ color: '#007bff', textDecoration: 'none' }}>+ New Employee</a></li>
        <li><a href="/timesheets/" style={{ color: '#007bff', textDecoration: 'none' }}>Timesheets</a></li>
      </ul>
    </div>
  );
}
