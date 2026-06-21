function calculateBudget(
  days,
  budgetType
) {
  const multiplier = {
    Low: 50,
    Medium: 100,
    High: 200,
  };

  const daily =
    multiplier[budgetType] || 100;

  return {
    accommodation:
      daily * days * 0.4,

    food:
      daily * days * 0.3,

    activities:
      daily * days * 0.2,

    transport:
      daily * days * 0.1,

    total:
      daily * days,
  };
}

module.exports = {
  calculateBudget,
};