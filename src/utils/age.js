const BIRTH_DATE = { year: 2002, month: 11, day: 22 };

// Âge en années révolues, recalculé à chaque affichage
export const getAge = (today = new Date()) => {
  const month = today.getMonth() + 1;
  const birthdayPassed =
    month > BIRTH_DATE.month ||
    (month === BIRTH_DATE.month && today.getDate() >= BIRTH_DATE.day);

  return today.getFullYear() - BIRTH_DATE.year - (birthdayPassed ? 0 : 1);
};
