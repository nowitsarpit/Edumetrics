const semesterData = {
  "Semester 1": {
    gpa: 8.2,
    cgpa: 8.2,
    attendance: "88%",
    subjects: 5,
    credits: 20,
    growth: "+0.2",
  },
  "Semester 2": {
    gpa: 7.8,
    cgpa: 8.0,
    attendance: "90%",
    subjects: 6,
    credits: 22,
    growth: "-0.4",
  },
  "Semester 3": {
    gpa: 8.0,
    cgpa: 8.0,
    attendance: "91%",
    subjects: 6,
    credits: 22,
    growth: "+0.2",
  },
  "Semester 4": {
    gpa: 8.0,
    cgpa: 8.0,
    attendance: "93%",
    subjects: 6,
    credits: 24,
    growth: "0",
  },
  "Semester 5": {
    gpa: 8.6,
    cgpa: 8.1,
    attendance: "95%",
    subjects: 7,
    credits: 26,
    growth: "+0.6",
  },
};

export const fetchSemesterData = async (semester) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(semesterData[semester] || semesterData["Semester 1"]);
    }, 500);
  });
};
