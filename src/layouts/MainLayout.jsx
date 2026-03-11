import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar/Sidebar';
import Navbar from '../components/Navbar/Navbar';
import styles from './MainLayout.module.css';

export default function MainLayout() {
    return (
        <div className={styles.layout}>
            <Sidebar />
            <div className={styles.mainContent}>
                <Navbar />
                <main className={styles.pageContent}>
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
