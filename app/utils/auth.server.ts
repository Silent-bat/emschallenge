import { redirect } from "react-router";
import { getDB } from "~/db/getDB";
import crypto from "crypto";

// Simple password hashing using crypto (in production, use bcrypt)
export function hashPassword(password: string): string {
  return crypto.createHash('sha256').update(password).digest('hex');
}

export function verifyPassword(password: string, hash: string): boolean {
  return hashPassword(password) === hash;
}

// Session management (simple cookie-based)
export async function createUserSession(email: string, redirectTo: string) {
  const db = await getDB();
  const user = await db.get("SELECT id, email, full_name FROM users WHERE email = ?", [email]);
  
  // In a real app, create a proper session token
  const sessionData = Buffer.from(JSON.stringify(user)).toString('base64');
  
  return redirect(redirectTo, {
    headers: {
      "Set-Cookie": `session=${sessionData}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${60 * 60 * 24 * 7}` // 7 days
    }
  });
}

export async function getUserSession(request: Request) {
  const cookieHeader = request.headers.get("Cookie");
  if (!cookieHeader) return null;
  
  const cookies = cookieHeader.split(';').reduce((acc, cookie) => {
    const [key, value] = cookie.trim().split('=');
    acc[key] = value;
    return acc;
  }, {} as Record<string, string>);
  
  const session = cookies.session;
  if (!session) return null;
  
  try {
    const userData = JSON.parse(Buffer.from(session, 'base64').toString());
    return userData;
  } catch {
    return null;
  }
}

export async function requireUser(request: Request) {
  const user = await getUserSession(request);
  if (!user) {
    throw redirect("/login");
  }
  return user;
}

export async function logout() {
  return redirect("/login", {
    headers: {
      "Set-Cookie": "session=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0"
    }
  });
}

export async function register(email: string, password: string, fullName: string) {
  const db = await getDB();
  
  // Check if user already exists
  const existingUser = await db.get("SELECT id FROM users WHERE email = ?", [email]);
  if (existingUser) {
    throw new Error("User with this email already exists");
  }
  
  // Create user
  const hashedPassword = hashPassword(password);
  await db.run(
    "INSERT INTO users (email, password, full_name) VALUES (?, ?, ?)",
    [email, hashedPassword, fullName]
  );
  
  return true;
}

export async function login(email: string, password: string) {
  const db = await getDB();
  
  const user = await db.get("SELECT * FROM users WHERE email = ?", [email]);
  if (!user) {
    throw new Error("Invalid email or password");
  }
  
  if (!verifyPassword(password, user.password)) {
    throw new Error("Invalid email or password");
  }
  
  return user;
}
