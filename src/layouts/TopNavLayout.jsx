import { Outlet, NavLink, Link } from 'react-router-dom';
import { HiOutlineViewGrid, HiOutlineSearch, HiOutlineBell } from 'react-icons/hi';
import styles from './TopNavLayout.module.css';

export default function TopNavLayout() {
    return (
        <div className={styles.topNavLayout}>
            <nav className={styles.topNav}>
                <div className={styles.leftNav}>
                    <Link to="/" className={styles.logoLink}>
                        <div className={styles.logoIcon}>
                            <HiOutlineViewGrid />
                        </div>
                        <span className={styles.logoText}>PrepMatrix</span>
                    </Link>
                    <div className={styles.navLinks}>
                        <NavLink to="/" className={styles.navLink}>Dashboard</NavLink>
                        <NavLink to="/companies" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}>Companies</NavLink>
                        <NavLink to="#" className={styles.navLink}>Practice</NavLink>
                        <NavLink to="#" className={styles.navLink}>Roadmaps</NavLink>
                    </div>
                </div>
                <div className={styles.rightNav}>
                    <div className={styles.searchBarSmall}>
                        <HiOutlineSearch style={{ color: 'var(--text-muted)' }} />
                        <input type="text" placeholder="Search companies..." />
                    </div>
                    <button className={styles.iconBtn}>
                        <HiOutlineBell />
                    </button>
                    <div className={styles.avatar}>AR</div>
                </div>
            </nav>
            <main className={styles.pageContent}>
                <Outlet />
            </main>
            <footer className={styles.footer}>
                <span>© 2024 PrepMatrix. All rights reserved. Designed for elite preparation.</span>
                <div className={styles.footerLinks}>
                    <a href="#">Privacy Policy</a>
                    <a href="#">Help Center</a>
                    <a href="#">Community</a>
                </div>
            </footer>
        </div>
    );
}
