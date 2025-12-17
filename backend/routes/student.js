const router = require("express").Router();

router.get("/stats", (req, res) => {
  res.json({
    total: 8,
    pending: 3,
    average: 76
  });
});

router.get("/assessments", (req, res) => {
  res.json([
    { title: "AI Mock Test", subject: "AI", type: "MCQ" },
    { title: "Python Quiz", subject: "Python", type: "MCQ" },
    { title: "DSA Practice", subject: "DSA", type: "MCQ" }
  ]);
});

module.exports = router;
