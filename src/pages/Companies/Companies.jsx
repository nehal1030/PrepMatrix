import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCompaniesProgress } from '../../services/api';
import { HiArrowRight } from 'react-icons/hi';
import { companies, filterTabs } from '../../data/companiesData';
import styles from './Companies.module.css';

export default function Companies() {
    const [activeFilter, setActiveFilter] = useState('All Companies');
    const [searchQuery, setSearchQuery] = useState('');
    const [visibleCount, setVisibleCount] = useState(8);
    const [progressMap, setProgressMap] = useState({});
    const navigate = useNavigate();

    useEffect(() => {
        setVisibleCount(8);
    }, [activeFilter, searchQuery]);

    let filtered = activeFilter === 'All Companies'
    ? companies
    : companies.filter(c => c.category === activeFilter);
    if (searchQuery.trim() !== '') {
        filtered = filtered.filter(c =>
            c.name.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }
    useEffect(() => {
        const fetchProgress = async () => {
            try {
            const data = await getCompaniesProgress();
            setProgressMap(data);
            } catch (err) {
            console.error(err);
            }
        };

        fetchProgress();
    }, []);

    return (
        <div className={styles.companiesPage}>

            <div className={styles.sectionTag}>
                Interview Preparation
            </div>
            <div className={styles.pageHeader}>
                <div className={styles.headerText}>
                    <h1>Company Roadmaps</h1>
                    <p>
                        Master the technical interviews at top-tier tech companies with curated tracks
                        and community-verified solutions.
                    </p>
                </div>
            </div>

            <div className={styles.controlsRow}>
                <div className={styles.searchWrapper}>
                    <input
                        type="text"
                        placeholder="Search companies..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className={styles.searchInput}
                    />
                </div>

                <div className={styles.filterTabs}>
                    {filterTabs.map((tab) => (
                        <button
                            key={tab}
                            className={`${styles.filterTab} ${activeFilter === tab ? styles.active : ''}`}
                            onClick={() => setActiveFilter(tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            <div className={styles.grid}>
                {filtered.slice(0, visibleCount).map((company) => (
                    <div key={company.id} className={styles.companyCard}>
                        <div className={styles.cardImage}
                        style={{ backgroundColor: company.color }}>
                            <span className={styles.companyInitial}>{company.initial}</span>
                            <span className={styles.categoryBadge}>{company.category}</span>
                        </div>
                        <div className={styles.cardBody}>
                            <div className={styles.companyName}>{company.name}</div>
                            <div className={styles.companyType}>{company.type}</div>
                            <div className={styles.progressSection}>
                                <div className={styles.progressHeader}>
                                    <span className={styles.progressLabel}>YOUR PROGRESS</span>
                                    <span className={styles.progressValue}>{progressMap[company.id] || 0}%</span>
                                </div>
                                <div className={styles.progressBar}>
                                    <div className={styles.progressFill} style={{ width: `${progressMap[company.id] || 0}%` }} />
                                </div>
                            </div>
                            <button
                                className={styles.viewBtn}
                                onClick={() => navigate(`/problems/${company.id}`)}
                            >
                                View Roadmap <HiArrowRight />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className={styles.loadMore}>
                Showing {Math.min(visibleCount, filtered.length)} of {filtered.length} companies.

                {visibleCount < filtered.length && (
                    <button
                        className={styles.loadMoreBtn}
                        onClick={() => setVisibleCount(prev => prev + 8)}
                    >
                        Load More
                    </button>
                )}
            </div>
        </div>
    );
}
