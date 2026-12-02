// src/pages/intern/InternShell.tsx
import { LayoutDashboard, FileText, FileStack } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import PortalShell from '../../components/PortalShell';

export default function InternShell() {
  const { can } = useAuth();

  const navItems = [
    { label: 'Dashboard',   icon: LayoutDashboard, path: '/intern',             show: true },
    { label: 'Resources',   icon: FileText,        path: '/intern/resources',   show: can('resources', 'read') },
    { label: 'Past Papers', icon: FileStack,       path: '/intern/past-papers', show: can('past_papers', 'read') },
  ].filter(item => item.show);

  return <PortalShell title="Intern Portal" navItems={navItems} homePath="/intern" />;
}
