import { redirect } from "react-router"
import { getUserSession } from "~/utils/auth.server";

export async function loader({ request }: any) {
  const user = await getUserSession(request);
  if (!user) {
    return redirect("/login");
  }
  return redirect("/employees");
}

export default function RootPage() {
  return <></>
}
