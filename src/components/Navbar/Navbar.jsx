import { useNavigate } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import { HiOutlineSearch, HiOutlineBell } from 'react-icons/hi';
import { BsFire, BsMoonStars, BsSun } from 'react-icons/bs';
import { useTheme } from '../../context/ThemeContext';
import styles from './Navbar.module.css';

export default function Navbar() {
    const { theme, toggleTheme } = useTheme();
    const navigate = useNavigate();
    const [globalSearch, setGlobalSearch] = useState('');

    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    // 🔥 Structured notification data (backend-ready)
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            message: "You solved 5 problems today",
            type: "progress",
            read: false,
            time: "2h ago"
        },
        {
            id: 2,
            message: "Your readiness score increased by 4%",
            type: "system",
            read: false,
            time: "5h ago"
        },
        {
            id: 3,
            message: "New roadmap added for Amazon",
            type: "update",
            read: true,
            time: "1d ago"
        }
    ]);

    const unreadCount = notifications.filter(n => !n.read).length;

    const handleSearch = (e) => {
        if (e.key === 'Enter' && globalSearch.trim() !== '') {
            navigate(`/search?query=${globalSearch}`);
        }
    };

    const toggleDropdown = () => {
        setIsOpen(prev => !prev);
    };

    const markAsRead = (id) => {
        setNotifications(prev =>
            prev.map(n =>
                n.id === id ? { ...n, read: true } : n
            )
        );
    };

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <header className={styles.navbar}>
            <div className={styles.searchBar}>
                <HiOutlineSearch className={styles.searchIcon} />
                <input
                    type="text"
                    placeholder="Search problems, topics..."
                    value={globalSearch}
                    onChange={(e) => setGlobalSearch(e.target.value)}
                    onKeyDown={handleSearch}
                />
            </div>

            <div className={styles.rightSection}>
                <div className={styles.streakBadge}>
                    <BsFire className={styles.streakIcon} />
                    15 DAY STREAK
                </div>

                <button className={styles.themeToggle} onClick={toggleTheme}>
                    {theme === 'dark' ? <BsSun /> : <BsMoonStars />}
                </button>

                {/* 🔔 Notification */}
                <div className={styles.notificationWrapper} ref={dropdownRef}>
                    <button className={styles.iconBtn} onClick={toggleDropdown}>
                        <HiOutlineBell />
                        {unreadCount > 0 && (
                            <span className={styles.badge}>{unreadCount}</span>
                        )}
                    </button>

                    {isOpen && (
                        <div className={styles.dropdown}>
                            <div className={styles.dropdownHeader}>
                                Notifications
                            </div>

                            {notifications.length === 0 ? (
                                <div className={styles.empty}>
                                    No notifications
                                </div>
                            ) : (
                                notifications.map((n) => (
                                    <div
                                        key={n.id}
                                        className={`${styles.notificationItem} ${!n.read ? styles.unread : ''}`}
                                        onClick={() => markAsRead(n.id)}
                                    >
                                        <div className={styles.message}>
                                            {n.message}
                                        </div>
                                        <div className={styles.time}>
                                            {n.time}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    )}
                </div>

                <div className={styles.userSection}>
                    <div className={styles.userInfo}>
                        <div className={styles.userName}>Alex Rivera</div>
                        <div className={styles.userTier}>GOLD TIER</div>
                    </div>
                    <div className={styles.avatar}>AR</div>
                </div>
            </div>
        </header>
    );
}