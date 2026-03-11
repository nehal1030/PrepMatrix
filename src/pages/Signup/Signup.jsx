import { Link, useNavigate } from 'react-router-dom';
import { useState } from "react";
import { signup } from "../../services/api";
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineEye, HiOutlineUser, HiArrowRight } from 'react-icons/hi';
import { FcGoogle } from 'react-icons/fc';
import { BsBarChartLine } from 'react-icons/bs';
import { useAuth } from '../../context/AuthContext';
import styles from '../Login/Login.module.css';
import Notification from "../../components/Notification/Notification";

export default function Signup() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [notification, setNotification] = useState(null);
    

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!name || !email || !password) {
            setNotification("All fields are required");
            setTimeout(() => setNotification(null), 3000);
            return;
        }

        const emailRegex = /\S+@\S+\.\S+/;

        if (!emailRegex.test(email)) {
            setNotification("Invalid email address");
            setTimeout(() => setNotification(null), 3000);
            return;
        }

        if (password.length < 6) {
            setNotification("Password must be at least 6 characters");
            setTimeout(() => setNotification(null), 3000);
            return;
        }

        try {
            const res = await signup({ name, email, password });

        if (res.user) {
            setNotification("Account created successfully. Please login.");
            setTimeout(() => {
                navigate("/login");
            }, 1500);
        } else {
                setNotification(res.message || "Signup failed");
                setTimeout(() => setNotification(null), 3000);
            }

        } catch (err) {
            setNotification("Server error");
            setTimeout(() => setNotification(null), 3000);
        }
    };

    return (
        <>
        <Notification message={notification} />
        <div className={styles.loginPage}>
            <div className={styles.logoSection}>
                <div className={styles.logoIcon}>
                    <BsBarChartLine />
                </div>
                <h1 className={styles.logoTitle}>PrepMatrix</h1>
                <p className={styles.logoSub}>Create your account to start your prep journey</p>
            </div>

            <form className={styles.formCard} onSubmit={handleSubmit}>
                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Full Name</label>
                    <div className={styles.inputWrapper}>
                        <HiOutlineUser className={styles.inputIcon} />
                    <input
                        type="text"
                        placeholder="Your full name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    </div>
                </div>

                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Email Address</label>
                    <div className={styles.inputWrapper}>
                        <HiOutlineMail className={styles.inputIcon} />
                        <input
                            type="email"
                            placeholder="Enter email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                </div>

                <div className={styles.fieldGroup}>
                    <label className={styles.fieldLabel}>Password</label>
                    <div className={styles.inputWrapper}>
                        <HiOutlineLockClosed className={styles.inputIcon} />
                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                        <button
                            type="button"
                            className={styles.eyeBtn}
                            onClick={() => setShowPassword(!showPassword)}
                        >
                            <HiOutlineEye />
                        </button>
                    </div>
                </div>

                <button type="submit" className={styles.loginBtn}>
                    Create Account <HiArrowRight />
                </button>

                <div className={styles.divider}>OR CONTINUE WITH</div>

                <button type="button" className={styles.googleBtn} onClick={() => { login(); navigate('/dashboard'); }}>
                    <FcGoogle className={styles.googleIcon} />
                    Sign up with Google
                </button>
            </form>

            <p className={styles.footerText}>
                Already have an account? <Link to="/login">Log in</Link>
            </p>

            <div className={styles.footerLinks}>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Support</a>
            </div>
        </div>
        </>
    );
}
