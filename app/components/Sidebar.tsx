import { Link, useLocation } from "react-router";

interface SidebarProps {
  user?: {
    email: string;
    full_name: string;
  };
}

export function Sidebar({ user }: SidebarProps) {
  const location = useLocation();
  
  const isActive = (path: string) => {
    if (path === '/employees' || path === '/timesheets') {
      return location.pathname.startsWith(path);
    }
    return location.pathname === path;
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h1>EMS</h1>
        <p>Employee Management System</p>
      </div>
      
      <nav className="sidebar-nav">
        <ul>
          <li>
            <Link 
              to="/employees" 
              className={isActive('/employees') ? 'active' : ''}
            >
              Employees
            </Link>
          </li>
          <li>
            <Link 
              to="/timesheets" 
              className={isActive('/timesheets') ? 'active' : ''}
            >
              Timesheets
            </Link>
          </li>
        </ul>
      </nav>

      {user && (
        <div className="sidebar-footer">
          <div className="user-info">
            <div className="user-avatar">
              {user.full_name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>
                {user.full_name}
              </div>
              <div style={{ fontSize: '0.8rem', opacity: 0.8 }}>
                {user.email}
              </div>
            </div>
          </div>
          <form method="post" action="/logout" style={{ marginTop: '1rem' }}>
            <button type="submit" className="logout-btn">
              Logout
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
