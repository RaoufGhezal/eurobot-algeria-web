import {
  createContext,
  useEffect,
  useState,
  type ReactNode,
  useContext,
} from "react";
import { AdminService } from "../services/admin.service";

export const AdminContext = createContext<
  | {
      admin: boolean;
      loading: boolean;
      enter: (code: string) => Promise<void>;
    }
  | undefined
>(undefined);

export function AdminProvider({ children }: { children: ReactNode }) {
  const [admin, setAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const isAdmin = await AdminService.check();
        setAdmin(isAdmin);
      } catch {
        setAdmin(false);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const enter = async (code: string) => {
    await AdminService.enter(code);
    setAdmin(true);
  };

  return (
    <AdminContext.Provider value={{ admin, loading, enter }}>
      {children}
    </AdminContext.Provider>
  );
}

export function useAdmin() {
  const context = useContext(AdminContext);

  if (context) {
    return context;
  }

  throw new Error("Must be used within AdminProvider");
}
