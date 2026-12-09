/*
  Settings for the T-Level placement assessment.
  Edit this file on GitHub to change how the activity runs. Both index.html
  (candidate) and assessor.html (dashboard) read it.
*/
window.ASSESSMENT_CONFIG = {
  // OPTIONAL: paste your Google Apps Script web app URL here to collect every
  // candidate's results live in a Google Sheet (see README, "Live collection").
  // Leave it as "" to work offline: each device then keeps its results and the
  // assessor downloads a results file at the end.
  endpoint: "",

  // Candidate numbers offered on the start screen. Use numbers, not names.
  candidateIds: ["C1", "C2", "C3", "C4", "C5"],

  // Part 1 (robot routes): a gentle "time to move on" prompt appears after this many minutes.
  task1SoftMinutes: 12,

  // Part 2 (design challenge): total length in minutes.
  task3Minutes: 15,

  // Part 2: when each client message arrives, in minutes from the start of Part 2.
  messageMinutes: [2, 5, 8, 11]
};
