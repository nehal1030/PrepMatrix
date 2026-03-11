import { markAsSolved } from '../../services/api';
import { HiOutlineShare, HiOutlineLink, HiOutlineCheckCircle } from 'react-icons/hi';
import { BsFire, BsLock } from 'react-icons/bs';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getCompanyById } from '../../services/api';
import styles from './CompanyDetail.module.css';

export default function CompanyDetail() {
    const { id } = useParams();
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [notification, setNotification] = useState(null);
    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await getCompanyById(id);
                setData(response);
                setLoading(false);
            } catch (err) {
                console.error(err);
            }
        };
        fetchData();
    }, [id]);

    const handleMarkSolved = async (questionId) => {
        try {
            const updatedData = await markAsSolved({
                companyId: id,
                questionId
            });

            // detect points gained
            const oldPoints = data.company.points;
            const newPoints = updatedData.company.points;

            setData(updatedData);

            if (updatedData.company.mastery === 100) {
                setNotification("🎉 Track Completed! +200 Bonus PrepPoints");
            } 
            else if (newPoints > oldPoints) {
                setNotification(`⭐ +${newPoints - oldPoints} PrepPoints earned`);
            }

            setTimeout(() => {
                setNotification(null);
            }, 3000);

        } catch (err) {
            console.error("Error updating progress:", err);
        }
    };

    const badgeClass = (d) => {
        if (d === 'EASY') return styles.badgeEasy;
        if (d === 'HARD') return styles.badgeHard;
        return styles.badgeMedium;
    };

    if (loading) return <div>Loading...</div>;
    if (!data) return <div>No Data Found</div>;
    return (
        <>
        {notification && (
            <div className={styles.notification}>
                {notification}
            </div>
        )}
        <div className={styles.detailPage}>
            {/* Company Header */}
            <div className={styles.companyHeader}>
                <div className={styles.companyLogo}>G</div>
                <div className={styles.headerInfo}>
                    <div className={styles.headerTop}>
                        <h1 className={styles.headerTitle}>{data.company.name}</h1>
                        <span className={styles.tierBadge}>{data.company.badge}</span>
                    </div>
                    <div className={styles.headerSub}>{data.company.role}</div>
                </div>
                <div className={styles.headerRight}>
                    <div className={styles.masterySection}>
                        <div className={styles.masteryLabel}>Overall Mastery</div>
                        <div className={styles.masteryValue}>{data.company.mastery}<span className={styles.masteryUnit}>%</span></div>
                        <div className={styles.masteryBarBg}>
                            <div className={styles.masteryBarFill} style={{ width: `${data.company.mastery}%` }} />
                        </div>
                        <div className={styles.pointsBox}>
                            ⭐ {data.company.points} PrepPoints
                        </div>
                        <div className={styles.daysLeft}>{data.company.daysLeft} days left until interview target</div>
                    </div>
                    <button className={styles.shareBtn}>
                        <HiOutlineShare /> Share Progress
                    </button>
                </div>
            </div>

            {/* Main Content */}
            <div className={styles.contentGrid}>
                {/* Roadmap Timeline */}
                <div className={styles.roadmap}>
                    <div className={styles.roadmapTitle}>📋 Preparation Roadmap</div>
                    <div className={styles.timeline}>
                        {data.phases.map((phase) => (
                            <div key={phase.id} className={styles.phase}>
                                <div className={`${styles.phaseDot} ${phase.status === 'COMPLETED' ? styles.completed : phase.status === 'IN_PROGRESS' ? styles.active : ''}`} />
                                <div className={`${styles.phaseLabel} ${phase.status === 'COMPLETED' ? styles.green : phase.status === 'IN_PROGRESS' ? styles.orange : styles.gray}`}>
                                    PHASE {phase.id}
                                </div>
                                {phase.status === 'LOCKED' ? (
                                    <div className={styles.phaseLocked}>
                                        <BsLock /> {phase.name}
                                        <div className={styles.phaseTopics}>{phase.topics}</div>
                                    </div>
                                ) : (
                                    <div className={styles.phaseCard}>
                                    <div className={styles.phaseName}>{phase.name}</div>

                                    {phase.status === 'COMPLETED' && (
                                        <div className={styles.phaseStatus}>✅ COMPLETED</div>
                                    )}

                                    {phase.status === 'IN_PROGRESS' && (
                                        <div className={styles.phaseStatus}>🔥 IN PROGRESS</div>
                                    )}
                                </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Topic & Question Table */}
                <div className={styles.topicSection}>
                    <div className={styles.topicHeader}>
                        <div>
                            <div className={styles.topicIcon}><HiOutlineLink /></div>
                            <div className={styles.topicName}>{data.currentTopic.name}</div>
                            <div className={styles.topicDesc}>{data.currentTopic.description}</div>
                        </div>
                        <div className={styles.topicProgress}>
                            <div className={styles.topicProgressLabel}>Current Progress</div>
                            <div className={styles.topicProgressValue}>{data.currentTopic.solved} / {data.currentTopic.total} Questions Solved</div>
                            <div className={styles.topicProgressCircle}>{data.currentTopic.progress}%</div>
                        </div>
                    </div>

                    <table className={styles.questionTable}>
                        <thead>
                            <tr>
                                <th>STATUS</th>
                                <th>QUESTION TITLE</th>
                                <th>DIFFICULTY</th>
                                <th>GOOGLE FREQ.</th>
                                <th>ACTIONS</th>
                            </tr>
                        </thead>
                        <tbody>
                                {data.questions
                                    .filter(q => {
                                    const phase = data.phases.find(p => p.id === q.phaseId);
                                    return phase && phase.status !== "LOCKED";
                                    })
                                    .map((q) => (
                                <tr key={q.id}>
                                    <td>
                                        {q.solved ? (
                                            <HiOutlineCheckCircle className={`${styles.statusIcon} ${styles.solved}`} />
                                        ) : (
                                            <span className={`${styles.statusIcon} ${styles.unsolved}`}>○</span>
                                        )}
                                    </td>
                                    <td>
                                        <a
                                        href={q.link || "#"}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={styles.qTitleLink}
                                        >
                                        {q.title}
                                        </a>
                                        <div className={styles.qCode}>{q.code}</div>
                                    </td>
                                    <td><span className={`${styles.badge} ${badgeClass(q.difficulty)}`}>{q.difficulty}</span></td>
                                    <td>
                                        <div className={styles.freqDots}>
                                            {[...Array(5)].map((_, i) => (
                                                <span key={i} className={`${styles.freqDot} ${i >= q.freq ? styles.empty : ''}`} />
                                            ))}
                                        </div>
                                    </td>
                                    <td>
                                        {q.solved ? (
                                            <button className={`${styles.actionBtn} ${styles.viewSolutionBtn}`}>View Solution</button>
                                        ) : (
                                            <button className={`${styles.actionBtn} ${styles.markSolvedBtn}`} onClick={() => handleMarkSolved(q.id)}>Mark as Solved</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Bottom Row */}
            <div className={styles.bottomRow}>
                <div className={styles.insightCard}>
                    <div className={styles.insightTitle}>STUDY INSIGHTS</div>
                    <div className={styles.insightRow}>
                        <span className={styles.insightLabel}>Total Solved</span>
                        <span className={styles.insightValue}>{data.company.totalSolved} / {data.company.totalQuestions}</span>
                    </div>
                    <div className={styles.insightRow}>
                        <span className={styles.insightLabel}>Daily Streak</span>
                        <span className={styles.insightHighlight}><BsFire /> {data.company.dailyStreak} Days</span>
                    </div>
                </div>

                <div className={styles.tipCard}>
                    <div className={`${styles.tipIcon} ${styles.yellow}`}>💡</div>
                    <div className={styles.tipTitle}>Expert Tips for Google</div>
                    <div className={styles.tipText}>{data.tips.expert}</div>
                </div>

                <div className={styles.tipCard}>
                    <div className={`${styles.tipIcon} ${styles.red}`}>📊</div>
                    <div className={styles.tipTitle}>Company Insight</div>
                    <div className={styles.tipText}>{data.tips.insight}</div>
                </div>
            </div>
        </div>
    </>
    );
}
