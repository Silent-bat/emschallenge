import type { ActionFunction } from "react-router";
import { logout } from "~/utils/auth.server";

export const action: ActionFunction = async () => {
  return logout();
};
