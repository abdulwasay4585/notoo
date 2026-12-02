// src/pages/admin/AdminShell.tsx
import { LayoutDashboard, FileText, FileStack, Users, Activity } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import PortalShell from '../../components/PortalShell';

export default function AdminShell() {
  const { user, can } = useAuth();
  const isAdmin = user?.role === 'admin';

  const navItems = [
    { label: 'Dashboard',   icon: LayoutDashboard, path: '/admin',             show: true },
    { label: 'Resources',   icon: FileText,        path: '/admin/resources',   show: can('resources', 'read') },
    { label: 'Past Papers', icon: FileStack,       path: '/admin/past-papers', show: can('past_papers', 'read') },
    { label: 'Interns',     icon: Users,           path: '/admin/interns',     show: isAdmin },
    { label: 'Activity',    icon: Activity,        path: '/admin/activity',    show: isAdmin },
  ].filter(item => item.show);

  return <PortalShell title={isAdmin ? 'Admin Panel' : 'Intern Portal'} navItems={navItems} homePath="/admin" />;
}
