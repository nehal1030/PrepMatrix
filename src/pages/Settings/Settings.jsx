import { HiOutlineLockClosed, HiOutlineUser, HiOutlineTrash } from 'react-icons/hi';
import { BsMoonStars } from 'react-icons/bs';
import { useTheme } from '../../context/ThemeContext';
import styles from './Settings.module.css';
import { useAuth } from '../../context/AuthContext';
import { useState, useEffect } from 'react';
import { changePassword, deleteAccount, updateProfile } from "../../services/api";
import Notification from "../../components/Notification/Notification";

export default function Settings() {
    const { theme, toggleTheme } = useTheme();
    const { user , logout , login } = useAuth();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [notification, setNotification] = useState(null);

    useEffect(() => {
        if (user) {
            setName(user.name);
            setEmail(user.email);
        }
    }, [user]);

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const handlePasswordChange = async () => {
    if (newPassword !== confirmPassword) {
        alert("Passwords do not match");
        return;
    }
    if (newPassword.length < 6) {
        setNotification("Password must be at least 6 characters");
        setTimeout(() => setNotification(null), 3000);
        return;
    }
    const res = await changePassword({
        email: user.email,
        currentPassword,
        newPassword
    });
    setNotification(res.message);
    setTimeout(() => setNotification(null), 3000);
    };


    const handleDeleteAccount = async () => {
    const confirmDelete = window.confirm(
        "Are you sure you want to delete your account?"
    );
    if (!confirmDelete) return;
    const res = await deleteAccount({ email: user.email });
    setNotification(res.message);
    setTimeout(() => setNotification(null), 3000);
    logout();
    window.location.href = "/signup";
    };  


    const handleProfileUpdate = async () => {
    const res = await updateProfile({
        email: user.email,
        name,
        newEmail: email
    });
    setNotification(res.message);
    setTimeout(() => setNotification(null), 3000);
    login(res.user); // update localStorage + context
    };

    return (
        <>
        <Notification message={notification} />
        <div className={styles.settingsPage}>
            <div className={styles.pageHeader}>
                <h1>Settings</h1>
                <p>Manage your account preferences and profile.</p>
            </div>

            {/* Update Username */}
            <div className={styles.section}>
                <h3 className={styles.sectionTitle}><HiOutlineUser /> Profile Information</h3>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Username</label>
                    <input
                        className={styles.input}
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Email Address</label>
                    <input
                        className={styles.input}
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>
                <button className={styles.saveBtn} onClick={handleProfileUpdate}>Save Changes</button>
            </div>

            {/* Change Password */}
            <div className={styles.section}>
                <h3 className={styles.sectionTitle}><HiOutlineLockClosed /> Change Password</h3>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Current Password</label>
                    <input className={styles.input}
                        type="password"
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)} 
                    />
                </div>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>New Password</label>
                    <input
                        className={styles.input}
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                    />
                </div>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Confirm New Password</label>
                    <input
                        className={styles.input}
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                </div>
                <button className={styles.saveBtn} onClick={handlePasswordChange}>Update Password</button>
            </div>

            {/* Theme Toggle */}
            <div className={styles.section}>
                <h3 className={styles.sectionTitle}><BsMoonStars /> Appearance</h3>
                <div className={styles.themeRow}>
                    <div className={styles.themeInfo}>
                        <h4>Dark Mode</h4>
                        <p>Toggle between light and dark themes</p>
                    </div>
                    <div
                        className={`${styles.toggleSwitch} ${theme === 'dark' ? styles.active : ''}`}
                        onClick={toggleTheme}
                    >
                        <div className={styles.toggleDot} />
                    </div>
                </div>
            </div>

            {/* Danger Zone */}
            <div className={`${styles.section} ${styles.dangerSection}`}>
                <h3 className={`${styles.sectionTitle} ${styles.dangerTitle}`}><HiOutlineTrash /> Danger Zone</h3>
                <p className={styles.dangerText}>
                    Once you delete your account, there is no going back. All your data, progress, and history will be permanently removed. Please be certain.
                </p>
                <button className={styles.deleteBtn} onClick={handleDeleteAccount}>Delete Account</button>
            </div>
        </div>
        </>
    );
}
