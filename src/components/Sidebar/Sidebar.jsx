import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
    HiOutlineViewGrid, HiOutlineCode, HiOutlineDocumentText,
    HiOutlineChartBar, HiOutlineCog, HiOutlineLogout,
    HiChevronLeft, HiChevronRight
} from 'react-icons/hi';
import { BsTrophy, BsChatDots } from 'react-icons/bs';
import { useAuth } from '../../context/AuthContext';
import styles from './Sidebar.module.css';

const mainNav = [
    { to: '/dashboard', icon: <HiOutlineViewGrid />, label: 'Dashboard' },
    { to: '/problems', icon: <HiOutlineCode />, label: 'Problems' },
    { to: '/reports', icon: <HiOutlineDocumentText />, label: 'Reports' },
    { to: '/analytics', icon: <HiOutlineChartBar />, label: 'Analytics' },
];

const communityNav = [
    { to: '/leaderboard', icon: <BsTrophy />, label: 'Leaderboard' },
    { to: '/discussions', icon: <BsChatDots />, label: 'Discussions' },
];

export default function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);
    const { logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <aside className={`${styles.sidebar} ${collapsed ? styles.collapsed : ''}`}>
            <div className={styles.logo}>
                <div className={styles.logoIcon}>
                    <HiOutlineViewGrid />
                </div>
                {!collapsed && <span className={styles.logoText}>PrepMatrix</span>}
            </div>

            <button
                className={styles.collapseBtn}
                onClick={() => setCollapsed(!collapsed)}
                title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            >
                {collapsed ? <HiChevronRight /> : <HiChevronLeft />}
            </button>

            <nav className={styles.navSection}>
                {mainNav.map((item) => (
                    <NavLink
                        key={item.label}
                        to={item.to}
                        className={({ isActive }) =>
                            `${styles.navItem} ${isActive ? styles.active : ''}`
                        }
                        title={collapsed ? item.label : undefined}
                    >
                        <span className={styles.icon}>{item.icon}</span>
                        {!collapsed && item.label}
                    </NavLink>
                ))}
            </nav>

            {!collapsed && <div className={styles.sectionLabel}>COMMUNITY</div>}
            <nav className={styles.navSection}>
                {communityNav.map((item) => (
                    <NavLink
                        key={item.label}
                        to={item.to}
                        className={({ isActive }) =>
                            `${styles.navItem} ${isActive ? styles.active : ''}`
                        }
                        title={collapsed ? item.label : undefined}
                    >
                        <span className={styles.icon}>{item.icon}</span>
                        {!collapsed && item.label}
                    </NavLink>
                ))}
            </nav>

            <div className={styles.spacer} />

            <div className={styles.bottomSection}>
                <NavLink
                    to="/settings"
                    className={({ isActive }) =>
                        `${styles.navItem} ${isActive ? styles.active : ''}`
                    }
                    title={collapsed ? 'Settings' : undefined}
                >
                    <span className={styles.icon}><HiOutlineCog /></span>
                    {!collapsed && 'Settings'}
                </NavLink>

                <button
                    className={styles.navItem}
                    onClick={handleLogout}
                    style={{ width: '100%', background: 'transparent', border: 'none', cursor: 'pointer' }}
                    title={collapsed ? 'Logout' : undefined}
                >
                    <span className={styles.icon}><HiOutlineLogout /></span>
                    {!collapsed && 'Logout'}
                </button>

                {!collapsed && (
                    <div className={styles.planBadge}>
                        <span className={styles.planLabel}>Current Plan</span>
                        <span className={styles.planValue}>
                            PRO <span className={styles.planDot}></span>
                        </span>
                    </div>
                )}
            </div>
        </aside>
    );
}
