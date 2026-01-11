import { redirect, type ActionFunction } from "react-router";
import { getDB } from "~/db/getDB";
import { EmployeeForm } from "~/components/EmployeeForm";
import { saveUploadedFile } from "~/utils/fileUpload";
import { requireUser } from "~/utils/auth.server";

export async function loader({ request }: any) {
  await requireUser(request);
  return {};
}

export const action: ActionFunction = async ({ request }) => {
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
  
  // Insert employee first to get ID
  const result = await db.run(
    'INSERT INTO employees (full_name, email, phone_number, date_of_birth, job_title, department, salary, start_date, end_date) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
    [full_name, email, phone_number, date_of_birth, job_title, department, salary, start_date, end_date]
  );
  
  const employeeId = result.lastID;
  let photo_path = null;
  let documents: string[] = [];

  // Handle photo upload
  const photo = formData.get("photo") as File;
  if (photo && photo.size > 0) {
    photo_path = await saveUploadedFile(photo, 'photo', employeeId);
  }

  // Handle document uploads
  const documentFiles = formData.getAll("documents") as File[];
  for (const doc of documentFiles) {
    if (doc && doc.size > 0) {
      const docPath = await saveUploadedFile(doc, 'document', employeeId);
      documents.push(docPath);
    }
  }

  // Update employee with file paths
  if (photo_path || documents.length > 0) {
    await db.run(
      'UPDATE employees SET photo_path = ?, documents = ? WHERE id = ?',
      [photo_path, documents.length > 0 ? JSON.stringify(documents) : null, employeeId]
    );
  }

  return redirect("/employees");
}

export default function NewEmployeePage() {
  return (
    <div style={{ padding: '20px' }}>
      <h1>Create New Employee</h1>
      <EmployeeForm />
      <hr style={{ margin: '30px 0' }} />
      <ul style={{ listStyle: 'none', padding: 0, display: 'flex', gap: '20px' }}>
        <li><a href="/employees" style={{ color: '#007bff', textDecoration: 'none' }}>← Back to Employees</a></li>
        <li><a href="/timesheets" style={{ color: '#007bff', textDecoration: 'none' }}>Timesheets</a></li>
      </ul>
    </div>
  );
}
