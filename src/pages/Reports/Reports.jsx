import { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiOutlineDownload, HiOutlineSearch, HiOutlineEye, HiChevronLeft, HiChevronRight, HiOutlineChevronUp, HiOutlineChevronDown } from 'react-icons/hi';
import { reportFilters, reportStats, solvedQuestions } from '../../data/reportsData';
import styles from './Reports.module.css';

const PAGE_SIZE = 8;

export default function Reports() {
    const navigate = useNavigate();
    const [currentPage, setCurrentPage] = useState(1);
    const [searchInput, setSearchInput] = useState('');
    const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });
    const [filters, setFilters] = useState({
        search: '',
        topic: 'All Topics',
        difficulty: 'All Difficulty',
        status: 'All Status',
        timeRange: 'All Time'
    });

    // Debounce search input
    useEffect(() => {
        const timer = setTimeout(() => {
            setFilters(prev => ({ ...prev, search: searchInput }));
        }, 300);
        return () => clearTimeout(timer);
    }, [searchInput]);

    // Reset page to 1 on filter or sort change
    useEffect(() => {
        setCurrentPage(1);
    }, [filters, sortConfig]);

    // Backend-ready structure: easily replaceable with an API call later
    const { data: filteredQuestions, meta: stats } = useMemo(() => {
        const result = solvedQuestions.filter((q) => {
            // Search Match
            const matchSearch = q.title.toLowerCase().includes(filters.search.toLowerCase());

            // Difficulty Match
            const matchDiff = filters.difficulty === 'All Difficulty' || q.difficulty === filters.difficulty;

            // Status Match (mock since status isn't originally present)
            const matchStatus = filters.status === 'All Status' || (q.status || 'Solved') === filters.status;

            // Topic Match (Handles cases like "String, DP", "DP", "Dynamic Programming")
            let matchTopic = true;
            if (filters.topic !== 'All Topics') {
                const normalize = (t) => t.toLowerCase().replace(/dynamic programming/g, 'dp').trim();
                const selectedTopic = normalize(filters.topic);
                const qTopics = q.topic.split(',').map(normalize);
                matchTopic = qTopics.some(t => t.includes(selectedTopic) || selectedTopic.includes(t));
            }

            // Time Range Match
            let matchTime = true;
            if (filters.timeRange !== 'All Time') {
                const daysAllowed = filters.timeRange === 'Last 7 Days' ? 7 : (filters.timeRange === 'Last 30 Days' ? 30 : 90);
                const daysDiff = (new Date('2024-10-15') - new Date(q.date)) / (1000 * 3600 * 24);
                matchTime = daysDiff <= daysAllowed;
            }

            return matchSearch && matchDiff && matchStatus && matchTopic && matchTime;
        });

        // Apply Sorting
        const sortedResult = [...result].sort((a, b) => {
            if (sortConfig.key === 'time') {
                const timeA = parseInt(a.time.split('m')[0]) * 60 + parseInt(a.time.substring(a.time.indexOf(' ') + 1).replace('s', ''));
                const timeB = parseInt(b.time.split('m')[0]) * 60 + parseInt(b.time.substring(b.time.indexOf(' ') + 1).replace('s', ''));
                return sortConfig.direction === 'asc' ? timeA - timeB : timeB - timeA;
            }
            if (sortConfig.key === 'date') {
                return sortConfig.direction === 'asc'
                    ? new Date(a.date).getTime() - new Date(b.date).getTime()
                    : new Date(b.date).getTime() - new Date(a.date).getTime();
            }
            if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === 'asc' ? -1 : 1;
            if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === 'asc' ? 1 : -1;
            return 0;
        });

        // Calculate dynamic stats
        const dynamicStats = {
            readinessScore: result.length > 0 ? reportStats.readinessScore : 0,
            readinessTarget: reportStats.readinessTarget,
            totalSolved: result.length,
            easySolved: result.filter(q => q.difficulty === 'Easy').length,
            mediumSolved: result.filter(q => q.difficulty === 'Medium').length,
            hardSolved: result.filter(q => q.difficulty === 'Hard').length,
            avgTime: (() => {
                if (result.length === 0) return '0m 0s';
                const totalSeconds = result.reduce((acc, q) => {
                    const m = parseInt(q.time.split('m')[0]) || 0;
                    const s = parseInt(q.time.substring(q.time.indexOf(' ') + 1).replace('s', '')) || 0;
                    return acc + (m * 60) + s;
                }, 0);
                const avgSec = Math.floor(totalSeconds / result.length);
                return `${Math.floor(avgSec / 60)}m ${avgSec % 60}s`;
            })(),
            avgTimeBenchmark: reportStats.avgTimeBenchmark
        };

        return {
            success: true,
            data: sortedResult,
            meta: dynamicStats
        };
    }, [filters, sortConfig]);

    const handleClearFilters = () => {
        setSearchInput('');
        setFilters({
            search: '',
            topic: 'All Topics',
            difficulty: 'All Difficulty',
            status: 'All Status',
            timeRange: 'All Time'
        });
        setSortConfig({ key: 'date', direction: 'desc' });
    };

    const handleDownloadCSV = () => {
        if (filteredQuestions.length === 0) return;
        const headers = ['Date', 'Question', 'Company', 'Topic', 'Difficulty', 'Time Taken'];
        const rows = filteredQuestions.map(q =>
            [q.date, `"${q.title}"`, q.company, `"${q.topic}"`, q.difficulty, q.time]
        );
        const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'reports_export.csv');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    const requestSort = (key) => {
        let direction = 'desc';
        if (sortConfig.key === key && sortConfig.direction === 'desc') {
            direction = 'asc';
        }
        setSortConfig({ key, direction });
    };

    const handleViewDetails = (id) => {
        navigate(`/questions/${id}`);
    };

    const SortIcon = ({ columnKey }) => {
        if (sortConfig.key !== columnKey) return null;
        return sortConfig.direction === 'asc'
            ? <HiOutlineChevronUp className={styles.sortIcon} />
            : <HiOutlineChevronDown className={styles.sortIcon} />;
    };

    const totalPages = Math.max(1, Math.ceil(filteredQuestions.length / PAGE_SIZE));
    const startIdx = (currentPage - 1) * PAGE_SIZE;
    const pageData = filteredQuestions.slice(startIdx, startIdx + PAGE_SIZE);

    const badgeClass = (d) => {
        if (d === 'Hard') return styles.badgeHard;
        if (d === 'Medium') return styles.badgeMedium;
        return styles.badgeEasy;
    };

    return (
        <div className={styles.reportsPage}>
            <div className={styles.pageHeader}>
                <h1>Performance Audit</h1>
                <p>Track your progress, analyze patterns, and identify areas to improve.</p>
            </div>

            {/* Stat Cards */}
            <div className={styles.statsRow}>
                {/* Readiness Score */}
                <div className={styles.statCard}>
                    <div className={styles.statLabel}>Readiness Score</div>
                    <div className={styles.statValue}>
                        {stats.readinessScore}%
                    </div>
                    <div className={styles.statSub}>Target: {stats.readinessTarget}%</div>
                    <div className={styles.statBarBg}>
                        <div className={styles.statBarFill} style={{ width: `${stats.readinessScore}%` }} />
                    </div>
                </div>

                {/* Questions Solved */}
                <div className={styles.statCard}>
                    <div className={styles.statLabel}>Questions Solved</div>
                    <div className={styles.statValue}>{stats.totalSolved}</div>
                    <div className={styles.diffBreakdown}>
                        <span className={styles.diffItem}>
                            <span className={styles.diffDot} style={{ background: 'var(--badge-easy)' }} />
                            <span className={styles.diffLabel}>Easy</span>
                            <span className={styles.diffCount}>{stats.easySolved}</span>
                        </span>
                        <span className={styles.diffItem}>
                            <span className={styles.diffDot} style={{ background: 'var(--badge-medium)' }} />
                            <span className={styles.diffLabel}>Med</span>
                            <span className={styles.diffCount}>{stats.mediumSolved}</span>
                        </span>
                        <span className={styles.diffItem}>
                            <span className={styles.diffDot} style={{ background: 'var(--badge-hard)' }} />
                            <span className={styles.diffLabel}>Hard</span>
                            <span className={styles.diffCount}>{stats.hardSolved}</span>
                        </span>
                    </div>
                </div>

                {/* Avg Solution Time */}
                <div className={styles.statCard}>
                    <div className={styles.statLabel}>Avg. Solution Time</div>
                    <div className={styles.statValue}>{stats.avgTime}</div>
                    <div className={styles.statSub}>Benchmark: {stats.avgTimeBenchmark}</div>
                </div>
            </div>

            {/* Filters */}
            <div className={styles.filtersRow}>
                <div className={styles.searchBar}>
                    <HiOutlineSearch className={styles.searchIcon} />
                    <input
                        type="text"
                        placeholder="Search questions..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                    />
                </div>
                <select
                    className={styles.filterSelect}
                    value={filters.topic}
                    onChange={(e) => setFilters(prev => ({ ...prev, topic: e.target.value }))}
                >
                    {reportFilters.topics.map(o => <option key={o}>{o}</option>)}
                </select>
                <select
                    className={styles.filterSelect}
                    value={filters.difficulty}
                    onChange={(e) => setFilters(prev => ({ ...prev, difficulty: e.target.value }))}
                >
                    {reportFilters.difficulty.map(o => <option key={o}>{o}</option>)}
                </select>
                {/* Added required Status Dropdown using existing layout class */}
                <select
                    className={styles.filterSelect}
                    value={filters.status}
                    onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                >
                    {reportFilters.status.map(o => <option key={o}>{o}</option>)}
                </select>
                <select
                    className={styles.filterSelect}
                    value={filters.timeRange}
                    onChange={(e) => setFilters(prev => ({ ...prev, timeRange: e.target.value }))}
                >
                    {reportFilters.timeRange.map(o => <option key={o}>{o}</option>)}
                </select>
                <div className={styles.spacer} />
                <button className={styles.downloadBtn} onClick={handleDownloadCSV} disabled={filteredQuestions.length === 0}>
                    <HiOutlineDownload /> Download CSV
                </button>
            </div>

            {/* Table */}
            <div className={styles.tableCard}>
                {filteredQuestions.length === 0 ? (
                    <div className={styles.emptyState}>
                        <p>No questions match your current filters.</p>
                        <button className={styles.clearBtn} onClick={handleClearFilters}>
                            Clear Filters
                        </button>
                    </div>
                ) : (
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th className={styles.sortableHeader} onClick={() => requestSort('date')}>
                                    Date <SortIcon columnKey="date" />
                                </th>
                                <th className={styles.sortableHeader} onClick={() => requestSort('title')}>
                                    Question <SortIcon columnKey="title" />
                                </th>
                                <th className={styles.sortableHeader} onClick={() => requestSort('company')}>
                                    Company <SortIcon columnKey="company" />
                                </th>
                                <th>Topic</th>
                                <th className={styles.sortableHeader} onClick={() => requestSort('difficulty')}>
                                    Difficulty <SortIcon columnKey="difficulty" />
                                </th>
                                <th className={styles.sortableHeader} onClick={() => requestSort('time')}>
                                    Time Taken <SortIcon columnKey="time" />
                                </th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pageData.map((q) => (
                                <tr key={q.id}>
                                    <td className={styles.timeCell}>{q.date}</td>
                                    <td>{q.title}</td>
                                    <td><span className={styles.platformBadge}>{q.company}</span></td>
                                    <td>{q.topic}</td>
                                    <td><span className={`${styles.badge} ${badgeClass(q.difficulty)}`}>{q.difficulty}</span></td>
                                    <td className={styles.timeCell}>{q.time}</td>
                                    <td>
                                        <button
                                            className={styles.viewIcon}
                                            title="View details"
                                            onClick={() => handleViewDetails(q.id)}
                                        >
                                            <HiOutlineEye />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}

                {/* Pagination */}
                <div className={styles.pagination}>
                    <span className={styles.pageInfo}>
                        Showing {filteredQuestions.length === 0 ? 0 : startIdx + 1}–{Math.min(startIdx + PAGE_SIZE, filteredQuestions.length)} of {filteredQuestions.length} results
                    </span>
                    <div className={styles.pageButtons}>
                        <button
                            className={styles.pageBtn}
                            onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                            disabled={currentPage === 1}
                        >
                            <HiChevronLeft />
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => (
                            <button
                                key={i + 1}
                                className={`${styles.pageBtn} ${currentPage === i + 1 ? styles.active : ''}`}
                                onClick={() => setCurrentPage(i + 1)}
                            >
                                {i + 1}
                            </button>
                        ))}
                        <button
                            className={styles.pageBtn}
                            onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                            disabled={currentPage === totalPages}
                        >
                            <HiChevronRight />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
