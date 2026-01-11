import { Form, redirect, useActionData } from "react-router";
import type { ActionFunction } from "react-router";
import { register, createUserSession, getUserSession } from "~/utils/auth.server";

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
  const fullName = formData.get("full_name") as string;

  try {
    await register(email, password, fullName);
    return createUserSession(email, "/employees");
  } catch (error: any) {
    return { error: error.message };
  }
};

export default function RegisterPage() {
  const actionData = useActionData<typeof action>();

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Register</h1>
        <Form method="post" className="auth-form">
          {actionData?.error && (
            <div className="auth-error">{actionData.error}</div>
          )}
          
          <div className="form-group">
            <label htmlFor="full_name">Full Name</label>
            <input
              type="text"
              name="full_name"
              id="full_name"
              required
              autoComplete="name"
            />
          </div>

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
              minLength={6}
              autoComplete="new-password"
            />
          </div>

          <button type="submit">Register</button>
        </Form>

        <div className="auth-link">
          Already have an account? <a href="/login">Login here</a>
        </div>
      </div>
    </div>
  );
}
