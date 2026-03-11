import { Link, useNavigate } from 'react-router-dom';
import { loginUser } from "../../services/api";
import { useState } from "react";
import { HiOutlineMail, HiOutlineLockClosed, HiOutlineEye, HiArrowRight } from 'react-icons/hi';
import { FcGoogle } from 'react-icons/fc';
import { BsBarChartLine } from 'react-icons/bs';
import { useAuth } from '../../context/AuthContext';
import styles from './Login.module.css';
import Notification from "../../components/Notification/Notification";

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [notification, setNotification] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!email || !password) {
            setNotification("Please fill all fields");
            setTimeout(() => setNotification(null), 3000);
            return;
        }

        const emailRegex = /\S+@\S+\.\S+/;

        if (!emailRegex.test(email)) {
            setNotification("Invalid email format");
            setTimeout(() => setNotification(null), 3000);
            return;
        }

        try {
            const res = await loginUser({ email, password });

            if (res.user) {
                login(res.user);
                navigate("/dashboard");
            } else {
                setNotification(res.message || "Login failed");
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
                <p className={styles.logoSub}>Enter your credentials to access your dashboard</p>
            </div>

            <form className={styles.formCard} onSubmit={handleSubmit}>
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
                    <label className={styles.fieldLabel}>
                        Password
                        <a href="#" className={styles.forgotLink}>Forgot password?</a>
                    </label>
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

                <label className={styles.remember}>
                    <input type="checkbox" />
                    Remember me for 30 days
                </label>

                <button type="submit" className={styles.loginBtn}>
                    Login to Dashboard <HiArrowRight />
                </button>

                <div className={styles.divider}>OR CONTINUE WITH</div>

                <button type="button" className={styles.googleBtn} onClick={() => { login(); navigate('/dashboard'); }}>
                    <FcGoogle className={styles.googleIcon} />
                    Sign in with Google
                </button>
            </form>

            <p className={styles.footerText}>
                Don't have an account? <Link to="/signup">Sign up for free</Link>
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
