function createCompany(name, role, questions, tips) {
  return {
    company: {
      name: `${name} Interview Prep`,
      badge: "TIER 1",
      role: role,
      mastery: 0,
      daysLeft: 14,
      totalSolved: 0,
      dailyStreak: 12,
      points: 0
    },

    phases: [
      { id: 1, name: "Foundations", status: "IN_PROGRESS" },
      { id: 2, name: "Advanced Structures", status: "LOCKED" },
      { id: 3, name: "System Design", status: "LOCKED" }
    ],

    questions,

    tips
  };
}

module.exports = createCompany;