import { useState } from 'react';
import { BsChatDots, BsHandThumbsUp, BsClock } from 'react-icons/bs';
import styles from './Discussions.module.css';

const threads = [
    { id: 1, title: 'Best approach for "Trapping Rain Water"?', author: 'Sarah Chen', replies: 24, likes: 56, time: '2 hours ago', tags: ['Two Pointers', 'Array'] },
    { id: 2, title: 'Google interview experience – L4 SDE', author: 'James Park', replies: 42, likes: 128, time: '5 hours ago', tags: ['Interview', 'Google'] },
    { id: 3, title: 'Dynamic Programming roadmap for beginners', author: 'Priya Patel', replies: 31, likes: 89, time: '1 day ago', tags: ['DP', 'Roadmap'] },
    { id: 4, title: 'How to solve graph problems faster?', author: 'Mike Johnson', replies: 18, likes: 45, time: '1 day ago', tags: ['Graphs', 'BFS/DFS'] },
    { id: 5, title: 'System Design tips for FAANG', author: 'Emily Zhang', replies: 55, likes: 201, time: '2 days ago', tags: ['System Design', 'FAANG'] },
];

export default function Discussions() {
    return (
        <div className={styles.page}>
            <div className={styles.header}>
                <div>
                    <h1><BsChatDots style={{ color: 'var(--accent-teal)' }} /> Discussions</h1>
                    <p>Join the conversation with fellow engineers.</p>
                </div>
                <button className={styles.newBtn}>+ New Thread</button>
            </div>

            <div className={styles.threadList}>
                {threads.map((t) => (
                    <div key={t.id} className={styles.threadCard}>
                        <div className={styles.threadMain}>
                            <h3 className={styles.threadTitle}>{t.title}</h3>
                            <div className={styles.threadMeta}>
                                <span className={styles.author}>{t.author}</span>
                                <span className={styles.dot}>·</span>
                                <span><BsClock /> {t.time}</span>
                            </div>
                            <div className={styles.tags}>
                                {t.tags.map((tag) => (
                                    <span key={tag} className={styles.tag}>{tag}</span>
                                ))}
                            </div>
                        </div>
                        <div className={styles.threadStats}>
                            <span className={styles.stat}><BsChatDots /> {t.replies}</span>
                            <span className={styles.stat}><BsHandThumbsUp /> {t.likes}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
