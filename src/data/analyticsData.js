export const analyticsStats = [
    { label: 'Overall Accuracy', value: '84.2%', change: '+2.4%', changeType: 'up', icon: 'chart' },
    { label: 'Percentile Rank', value: 'Top 2%', sub: 'Better than 98% of users this week', icon: 'trend' },
    { label: 'Questions Solved', value: '152', badge: '1,240 Total', sub: 'Solved in the last 7 days' },
    { label: 'Avg. Pace', value: '1m 45s', change: '-5s', changeType: 'down', sub: 'Benchmark target: 1m 30s' },
];

export const topicProficiency = [
    { name: 'Quantitative Reasoning', score: 92 },
    { name: 'Verbal Ability', score: 78 },
    { name: 'Logical Reasoning', score: 85 },
    { name: 'Data Interpretation', score: 64 },
];

export const companyReadiness = [
    { name: 'Google', initial: 'G', status: 'Ready (94%)', progress: 94, color: '#14b8a6' },
    { name: 'McKinsey & Co.', initial: 'M', status: 'Near (82%)', progress: 82, color: '#3b82f6' },
    { name: 'Goldman Sachs', initial: 'G', status: 'Target (71%)', progress: 71, color: '#3b82f6' },
    { name: 'Amazon', initial: 'A', status: 'Ready (88%)', progress: 88, color: '#14b8a6' },
];

export const weaknessAreas = [
    { topic: 'PERMUTATIONS', value: '42% Accuracy', note: 'Recommended: 20 practice questions in this sub-topic', color: '#ef4444' },
    { topic: 'CRITICAL REASONING', value: '58% Accuracy', note: "Struggling with 'Assumption' type questions", color: '#f59e0b' },
    { topic: 'TIME MANAGEMENT', value: '+45s Delay', note: 'Averaging 2m 15s on geometry questions', color: '#ef4444' },
];

// Generate heatmap data for practice consistency
export const heatmapData = Array.from({ length: 365 }, (_, i) => ({
    day: i,
    value: Math.floor(Math.random() * 5),
}));
