import styles from './Leaderboard.module.css';
import { BsTrophy } from 'react-icons/bs';

const leaderboardData = [
    { rank: 1, name: 'Sarah Chen', score: 2450, streak: 42, badge: '🥇' },
    { rank: 2, name: 'Alex Rivera', score: 2280, streak: 15, badge: '🥈' },
    { rank: 3, name: 'James Park', score: 2150, streak: 30, badge: '🥉' },
    { rank: 4, name: 'Priya Patel', score: 1980, streak: 22, badge: '' },
    { rank: 5, name: 'Mike Johnson', score: 1870, streak: 18, badge: '' },
    { rank: 6, name: 'Emily Zhang', score: 1750, streak: 12, badge: '' },
    { rank: 7, name: 'David Kim', score: 1620, streak: 8, badge: '' },
    { rank: 8, name: 'Lisa Wang', score: 1540, streak: 25, badge: '' },
];

export default function Leaderboard() {
    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <h1><BsTrophy style={{ color: 'var(--accent-orange)' }} /> Leaderboard</h1>
                <p>See how you stack up against top performers this week.</p>
            </div>

            <div className={styles.tableCard}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Rank</th>
                            <th>User</th>
                            <th>Score</th>
                            <th>Streak</th>
                        </tr>
                    </thead>
                    <tbody>
                        {leaderboardData.map((u) => (
                            <tr key={u.rank} className={u.name === 'Alex Rivera' ? styles.currentUser : ''}>
                                <td className={styles.rank}>{u.badge || `#${u.rank}`}</td>
                                <td>
                                    <div className={styles.userCell}>
                                        <div className={styles.avatar}>{u.name.charAt(0)}</div>
                                        {u.name}
                                    </div>
                                </td>
                                <td className={styles.score}>{u.score.toLocaleString()}</td>
                                <td className={styles.streak}>🔥 {u.streak} days</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
