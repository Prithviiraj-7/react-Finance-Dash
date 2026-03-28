import { NavLink } from 'react-router-dom';
import {
  RiDashboardLine, RiExchangeDollarLine, RiAddCircleLine,
  RiWalletLine, RiBarChartLine, RiRobot2Line
} from 'react-icons/ri';
import { motion } from 'framer-motion';
import './Sidebar.css';

const navItems = [
  { to: '/dashboard', icon: <RiDashboardLine />, label: 'Dashboard' },
  { to: '/transactions', icon: <RiExchangeDollarLine />, label: 'Transactions' },
  { to: '/transactions/new', icon: <RiAddCircleLine />, label: 'Add Transaction' },
  { to: '/budget', icon: <RiWalletLine />, label: 'Budget' },
  { to: '/analytics', icon: <RiBarChartLine />, label: 'Analytics' },
];

export default function Sidebar() {
  return (
    <motion.aside
      className="sidebar"
      initial={{ x: -60, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Logo */}
      <div className="sidebar-logo">
        <div className="sidebar-logo-icon">
          <RiRobot2Line />
        </div>
        <div>
          <span className="sidebar-logo-text">FinanceIQ</span>
          <span className="sidebar-logo-tag">Analytics</span>
        </div>
      </div>

      <div className="sidebar-divider" />

      {/* Nav */}
      <nav className="sidebar-nav">
        <p className="sidebar-section-label">Menu</p>
        {navItems.map(({ to, icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'active' : ''}`
            }
          >
            <span className="sidebar-icon">{icon}</span>
            <span className="sidebar-label">{label}</span>
          </NavLink>
        ))}
      </nav>


    </motion.aside>
  );
}
