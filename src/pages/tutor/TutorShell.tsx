// src/pages/tutor/TutorShell.tsx
import { LayoutDashboard, Users, BookOpen, Video, Radio, Bell, CreditCard } from 'lucide-react';
import PortalShell from '../../components/PortalShell';

const navItems = [
  { label: 'Dashboard',     icon: LayoutDashboard, path: '/tutor' },
  { label: 'Students',      icon: Users,           path: '/tutor/students' },
  { label: 'Courses',       icon: BookOpen,        path: '/tutor/courses' },
  { label: 'Videos',        icon: Video,           path: '/tutor/videos' },
  { label: 'Live Classes',  icon: Radio,           path: '/tutor/classes' },
  { label: 'Payments',      icon: CreditCard,      path: '/tutor/payments' },
  { label: 'Announcements', icon: Bell,            path: '/tutor/announcements' },
];

export default function TutorShell() {
  return <PortalShell title="Tutor Panel" navItems={navItems} homePath="/tutor" />;
}
