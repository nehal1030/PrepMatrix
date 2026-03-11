import { HiOutlineCheckCircle, HiTrendingUp } from 'react-icons/hi';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { statsData, weeklyActivity, difficultyDistribution, recentlySolved, topicProgress } from '../../data/dashboardData';
import styles from './Dashboard.module.css';

export default function Dashboard() {
    const badgeClass = (d) => {
        if (d === 'HARD') return styles.badgeHard;
        if (d === 'MEDIUM') return styles.badgeMedium;
        return styles.badgeEasy;
    };

    return (
        <div className={styles.dashboard}>
            {/* Welcome */}
            <div className={styles.welcome}>
                <h1>Welcome back, Alex</h1>
                <p>Your interview readiness has increased by <span className={styles.highlight}>+4%</span> since last week.</p>
            </div>

            {/* Stat Cards */}
            <div className={styles.statsRow}>
                {/* Total Solved */}
                <div className={styles.statCard}>
                    <div className={styles.statLabel}>{statsData[0].label}</div>
                    <div className={styles.statValue}>{statsData[0].value}</div>
                    <div className={styles.statSub}><HiTrendingUp /> {statsData[0].sub}</div>
                    <HiOutlineCheckCircle className={styles.statIcon} />
                </div>

                {/* Readiness Score */}
                <div className={styles.statCard}>
                    <div className={styles.statLabel}>{statsData[1].label}</div>
                    <div className={styles.statValue}>
                        {statsData[1].value}
                        <span className={styles.statTarget}>{statsData[1].sub}</span>
                    </div>
                    <div className={styles.progressBarBg}>
                        <div className={styles.progressBarFill} style={{ width: `${statsData[1].progress}%` }} />
                    </div>
                </div>

                {/* Daily Streak */}
                <div className={styles.statCard}>
                    <div className={styles.statLabel}>{statsData[2].label}</div>
                    <div className={styles.statValue}>
                        {statsData[2].value}<span className={styles.statUnit}>{statsData[2].unit}</span>
                    </div>
                    <div className={styles.streakDots}>
                        {statsData[2].streakDots.map((d, i) => (
                            <span key={i} className={`${styles.streakDot} ${d ? styles.active : ''}`} />
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Grid: Chart + Side Panel */}
            <div className={styles.mainGrid}>
                <div>
                    {/* Weekly Activity */}
                    <div className={styles.chartCard}>
                        <div className={styles.chartHeader}>
                            <h3 className={styles.chartTitle}>Weekly Activity</h3>
                            <button className={styles.chartDropdown}>LAST 7 DAYS ▾</button>
                        </div>
                        <ResponsiveContainer width="100%" height={220}>
                            <BarChart data={weeklyActivity} barCategoryGap="20%">
                                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#5a6a80', fontSize: 12 }} />
                                <YAxis hide />
                                <Tooltip contentStyle={{ background: '#111c2e', border: '1px solid #1a2740', borderRadius: 8, color: '#e8ecf1' }} />
                                <Bar dataKey="easy" stackId="a" fill="#22c55e" radius={[0, 0, 0, 0]} />
                                <Bar dataKey="medium" stackId="a" fill="#14b8a6" radius={[0, 0, 0, 0]} />
                                <Bar dataKey="hard" stackId="a" fill="#0f766e" radius={[4, 4, 0, 0]} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Recently Solved */}
                    <div className={styles.tableCard} style={{ marginTop: 20 }}>
                        <h3 className={styles.tableTitle}>Recently Solved</h3>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>PROBLEM TITLE</th>
                                    <th>DIFFICULTY</th>
                                    <th>TIME</th>
                                </tr>
                            </thead>
                            <tbody>
                                {recentlySolved.map((q, i) => (
                                    <tr key={i}>
                                        <td>
                                            <div className={styles.problemTitle}>{q.title}</div>
                                            <div className={styles.problemTags}>{q.tags}</div>
                                        </td>
                                        <td><span className={`${styles.badge} ${badgeClass(q.difficulty)}`}>{q.difficulty}</span></td>
                                        <td className={styles.timeCell}>{q.time}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Side Panel */}
                <div className={styles.sidePanel}>
                    {/* Difficulty Distribution Donut */}
                    <div className={styles.panelCard}>
                        <h3 className={styles.panelTitle}>Difficulty Distribution</h3>
                        <div style={{ position: 'relative' }}>
                            <ResponsiveContainer width="100%" height={180}>
                                <PieChart>
                                    <Pie
                                        data={difficultyDistribution}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={55}
                                        outerRadius={80}
                                        paddingAngle={3}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {difficultyDistribution.map((entry, index) => (
                                            <Cell key={index} fill={entry.color} />
                                        ))}
                                    </Pie>
                                </PieChart>
                            </ResponsiveContainer>
                            <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }} className={styles.donutCenter}>
                                <div className={styles.donutValue}>452</div>
                                <div className={styles.donutLabel}>TOTAL</div>
                            </div>
                        </div>
                        <div className={styles.legendList}>
                            {difficultyDistribution.map((d, i) => (
                                <div key={i} className={styles.legendItem}>
                                    <span className={styles.legendLeft}>
                                        <span className={styles.legendDot} style={{ background: d.color }} />
                                        {d.name}
                                    </span>
                                    <span className={styles.legendValue}>{d.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Topic Progress */}
                    <div className={styles.panelCard}>
                        <h3 className={styles.panelTitle}>Topic Progress</h3>
                        {topicProgress.map((t, i) => (
                            <div key={i} className={styles.topicItem}>
                                <div className={styles.topicHeader}>
                                    <span className={styles.topicName}>{t.name}</span>
                                    <span className={styles.topicPercent}>{t.progress}%</span>
                                </div>
                                <div className={styles.topicBar}>
                                    <div className={styles.topicBarFill} style={{ width: `${t.progress}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
