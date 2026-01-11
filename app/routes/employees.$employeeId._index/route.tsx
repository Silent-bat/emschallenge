import { useLoaderData, redirect, type ActionFunction } from "react-router";
import { getDB } from "~/db/getDB";
import { EmployeeForm } from "~/components/EmployeeForm";
import { saveUploadedFile, deleteUploadedFile } from "~/utils/fileUpload";
import { requireUser } from "~/utils/auth.server";

export async function loader({ params, request }: any) {
  await requireUser(request);
  const db = await getDB();
  const employee = await db.get(
    "SELECT * FROM employees WHERE id = ?",
    [params.employeeId]
  );
  
  if (!employee) {
    throw new Response("Employee not found", { status: 404 });
  }
  
  return { employee };
}

export const action: ActionFunction = async ({ request, params }) => {
  await requireUser(request);
  const formData = await request.formData();
  const full_name = formData.get("full_name");
  const email = formData.get("email");
  const phone_number = formData.get("phone_number");
  const date_of_birth = formData.get("date_of_birth");
  const job_title = formData.get("job_title");
  const department = formData.get("department");
  const salary = formData.get("salary");
  const start_date = formData.get("start_date");
  const end_date = formData.get("end_date") || null;

  const db = await getDB();
  const employeeId = parseInt(params.employeeId!);
  
  // Get current employee data
  const currentEmployee = await db.get("SELECT * FROM employees WHERE id = ?", [employeeId]);
  
  let photo_path = currentEmployee.photo_path;
  let documents = currentEmployee.documents ? JSON.parse(currentEmployee.documents) : [];

  // Handle new photo upload
  const photo = formData.get("photo") as File;
  if (photo && photo.size > 0) {
    // Delete old photo if exists
    if (photo_path) {
      deleteUploadedFile(photo_path);
    }
    photo_path = await saveUploadedFile(photo, 'photo', employeeId);
  }

  // Handle new document uploads
  const documentFiles = formData.getAll("documents") as File[];
  for (const doc of documentFiles) {
    if (doc && doc.size > 0) {
      const docPath = await saveUploadedFile(doc, 'document', employeeId);
      documents.push(docPath);
    }
  }

  await db.run(
    'UPDATE employees SET full_name = ?, email = ?, phone_number = ?, date_of_birth = ?, job_title = ?, department = ?, salary = ?, start_date = ?, end_date = ?, photo_path = ?, documents = ? WHERE id = ?',
    [full_name, email, phone_number, date_of_birth, job_title, department, salary, start_date, end_date, photo_path, documents.length > 0 ? JSON.stringify(documents) : null, employeeId]
  );

  return redirect("/employees");
}

export default function EmployeePage() {
  const { employee } = useLoaderData<typeof loader>();
  
  return (
    <div style={{ padding: '20px' }}>
      <h1>Update Employee</h1>
      <EmployeeForm employee={employee} />
      <hr style={{ margin: '30px 0' }} />
      <ul style={{ listStyle: 'none', padding: 0, display: 'flex', gap: '20px' }}>
        <li><a href="/employees" style={{ color: '#007bff', textDecoration: 'none' }}>← Back to Employees</a></li>
        <li><a href="/employees/new" style={{ color: '#007bff', textDecoration: 'none' }}>New Employee</a></li>
        <li><a href="/timesheets/" style={{ color: '#007bff', textDecoration: 'none' }}>Timesheets</a></li>
      </ul>
    </div>
  );
}
