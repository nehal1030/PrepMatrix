export const companyDetail = {
    name: 'Google Interview Prep',
    badge: 'TIER 1',
    role: 'Software Engineer, L4 Role • Target Oct 2024',
    mastery: 72,
    daysLeft: 14,
    totalSolved: 124,
    totalQuestions: 180,
    dailyStreak: 12,
};

export const phases = [
    { id: 1, name: 'Foundations', topics: 'Arrays, Strings, HashMaps', status: 'COMPLETED' },
    { id: 2, name: 'Advanced Structures', active: 'Linked Lists', progress: 40, status: 'IN_PROGRESS' },
    { id: 3, name: 'System Design', topics: 'Scalability, Caching, DBs', status: 'LOCKED' },
];

export const currentTopic = {
    name: 'Linked Lists',
    description: 'Master pointer manipulation and node traversal',
    solved: 4,
    total: 10,
    progress: 40,
};

export const questions = [
    { id: 1, title: 'Reverse a Linked List', code: 'LC #206', difficulty: 'EASY', solved: true, freq: 5 },
    { id: 2, title: 'Detect Cycle in a Linked List', code: 'LC #141 • Floyd\'s Cycle-Finding', difficulty: 'MEDIUM', solved: false, freq: 4 },
    { id: 3, title: 'Merge K Sorted Lists', code: 'LC #23 • Frequent Google Follow-up', difficulty: 'HARD', solved: false, freq: 4 },
    { id: 4, title: 'Remove Nth Node from End', code: 'LC #19', difficulty: 'MEDIUM', solved: false, freq: 3 },
];

export const tips = {
    expert: 'Google interviewers prioritize efficient space complexity. When working on Linked Lists, try to solve problems in-place without creating extra nodes.',
    insight: '"Merge K Sorted Lists" has appeared in 42% of L4 candidate interviews at Mountain View over the last 6 months.',
};
