import { Form, redirect, useActionData } from "react-router";
import type { ActionFunction } from "react-router";
import { login, createUserSession, getUserSession } from "~/utils/auth.server";

export async function loader({ request }: any) {
  // Redirect if already logged in
  const user = await getUserSession(request);
  if (user) {
    return redirect("/employees");
  }
  return {};
}

export const action: ActionFunction = async ({ request }) => {
  const formData = await request.formData();
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  try {
    await login(email, password);
    return createUserSession(email, "/employees");
  } catch (error: any) {
    return { error: error.message };
  }
};

export default function LoginPage() {
  const actionData = useActionData<typeof action>();

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Login</h1>
        
        <div style={{ 
          background: '#f0f9ff', 
          border: '1px solid #bae6fd', 
          borderRadius: '6px', 
          padding: '12px', 
          marginBottom: '20px',
          fontSize: '0.9rem'
        }}>
          <strong style={{ display: 'block', marginBottom: '8px', color: '#0369a1' }}>
            Default Credentials:
          </strong>
          <div style={{ color: '#0c4a6e' }}>
            <div>📧 Email: <code style={{ background: 'white', padding: '2px 6px', borderRadius: '3px' }}>admin@company.com</code></div>
            <div style={{ marginTop: '4px' }}>🔑 Password: <code style={{ background: 'white', padding: '2px 6px', borderRadius: '3px' }}>admin</code></div>
          </div>
        </div>

        <Form method="post" className="auth-form">
          {actionData?.error && (
            <div className="auth-error">{actionData.error}</div>
          )}
          
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              name="email"
              id="email"
              required
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              required
              autoComplete="current-password"
            />
          </div>

          <button type="submit">Login</button>
        </Form>

        <div className="auth-link">
          Don't have an account? <a href="/register">Register here</a>
        </div>
      </div>
    </div>
  );
}
