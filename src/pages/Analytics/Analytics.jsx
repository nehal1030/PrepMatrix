import { HiOutlineFilter, HiOutlineDownload, HiOutlineTrendingUp } from 'react-icons/hi';
import { BsExclamationTriangle } from 'react-icons/bs';
import { analyticsStats, topicProficiency, companyReadiness, weaknessAreas, heatmapData } from '../../data/analyticsData';
import styles from './Analytics.module.css';

const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];

export default function Analytics() {
    const heatLevel = (v) => {
        if (v === 0) return '';
        if (v === 1) return styles.l1;
        if (v === 2) return styles.l2;
        if (v === 3) return styles.l3;
        return styles.l4;
    };

    return (
        <div className={styles.analyticsPage}>
            {/* Header */}
            <div className={styles.pageHeader}>
                <div>
                    <h1>Performance Insights</h1>
                    <p>Real-time analysis of your preparation and readiness levels.</p>
                </div>
                <div className={styles.headerActions}>
                    <button className={styles.filterBtn}><HiOutlineFilter /> Filter</button>
                    <button className={styles.downloadBtn}><HiOutlineDownload /> Download Report</button>
                </div>
            </div>

            {/* Stats Row */}
            <div className={styles.statsRow}>
                {analyticsStats.map((s, i) => (
                    <div key={i} className={styles.statCard}>
                        <div className={styles.statHeader}>
                            <span className={styles.statLabel}>{s.label}</span>
                            {s.change && (
                                <span className={`${styles.statBadge} ${s.changeType === 'up' ? styles.up : styles.down}`}>{s.change}</span>
                            )}
                            {s.badge && (
                                <span className={`${styles.statBadge} ${styles.info}`}>{s.badge}</span>
                            )}
                        </div>
                        <div className={styles.statValue}>{s.value}</div>
                        {s.sub && <div className={styles.statSub}>{s.sub}</div>}
                        {i === 0 && <div className={styles.statBar} />}
                    </div>
                ))}
            </div>

            {/* Mid Grid */}
            <div className={styles.midGrid}>
                {/* Topic-wise Proficiency */}
                <div className={styles.card}>
                    <div className={styles.cardHeader}>
                        <h3 className={styles.cardTitle}>Topic-wise Proficiency</h3>
                        <button className={styles.cardDropdown}>Last 30 Days ▾</button>
                    </div>
                    {topicProficiency.map((t, i) => (
                        <div key={i} className={styles.proficiencyItem}>
                            <div className={styles.proficiencyHeader}>
                                <span className={styles.proficiencyName}>{t.name}</span>
                                <span className={styles.proficiencyValue}>{t.score}%</span>
                            </div>
                            <div className={styles.proficiencyBar}>
                                <div className={styles.proficiencyFill} style={{ width: `${t.score}%` }} />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Company Readiness */}
                <div className={styles.card}>
                    <h3 className={styles.cardTitle}>Company Readiness</h3>
                    <div style={{ marginTop: 16 }}>
                        {companyReadiness.map((c, i) => (
                            <div key={i} className={styles.readinessItem}>
                                <div className={styles.companyInitial}>{c.initial}</div>
                                <div className={styles.readinessInfo}>
                                    <div className={styles.readinessName}>{c.name}</div>
                                    <div className={styles.readinessBar}>
                                        <div className={styles.readinessFill} style={{ width: `${c.progress}%`, background: c.color }} />
                                    </div>
                                </div>
                                <span className={styles.readinessStatus}>{c.status}</span>
                            </div>
                        ))}
                    </div>
                    <a href="#" className={styles.viewLink}>View Detailed Requirements</a>
                </div>
            </div>

            {/* Heatmap */}
            <div className={styles.heatmapCard}>
                <div className={styles.heatmapHeader}>
                    <h3 className={styles.cardTitle}>Practice Consistency</h3>
                    <div className={styles.heatmapLegend}>
                        Less
                        {[0, 1, 2, 3, 4].map(l => (
                            <span key={l} className={styles.legendSquare} style={{
                                background: l === 0 ? 'var(--bg-input)' :
                                    l === 1 ? 'rgba(20,184,166,0.2)' :
                                        l === 2 ? 'rgba(20,184,166,0.4)' :
                                            l === 3 ? 'rgba(20,184,166,0.65)' :
                                                'var(--accent-teal)'
                            }} />
                        ))}
                        More
                    </div>
                </div>
                <div className={styles.heatmapSub}>Solved 1,240 questions in the past year</div>

                <div className={styles.heatmapGrid}>
                    {heatmapData.slice(0, 7 * 52).map((d, i) => (
                        <div key={i} className={`${styles.heatmapCell} ${heatLevel(d.value)}`} />
                    ))}
                </div>
                <div className={styles.heatmapMonths}>
                    {months.map(m => <span key={m}>{m}</span>)}
                </div>
            </div>

            {/* Weakness Areas */}
            <div className={styles.weaknessSection}>
                <h3 className={styles.weaknessTitle}>Critical Weakness Areas</h3>
                <div className={styles.weaknessGrid}>
                    {weaknessAreas.map((w, i) => (
                        <div key={i} className={styles.weaknessCard} style={{ borderLeftColor: w.color }}>
                            <div className={styles.weaknessTopic} style={{ color: w.color }}>
                                <BsExclamationTriangle /> {w.topic}
                            </div>
                            <div className={styles.weaknessValue}>{w.value}</div>
                            <div className={styles.weaknessNote}>{w.note}</div>
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.footer}>
                © 2024 PrepMatrix Analytics. All performance data is calculated relative to global user benchmarks.
            </div>
        </div>
    );
}
