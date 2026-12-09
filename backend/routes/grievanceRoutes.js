
const express = require("express");
const router = express.Router();
const db = require("../db");

// 1. POST - Submit Grievance
router.post("/", (req, res) => {

    const {
        studentId,
        studentName,
        category,
        subject,
        description
    } = req.body;

    const sql = `
        INSERT INTO grievances
        (student_id, student_name, category, subject, description)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [studentId, studentName, category, subject, description],
        (err, result) => {
            if (err) {
                return res.status(500).json({ error: err.message });
            }

            res.status(201).json({
                message: "Grievance submitted successfully",
                id: result.insertId
            });
        }
    );
});

// 2. GET - Display All Grievances
router.get("/", (req, res) => {

    const sql = "SELECT * FROM grievances ORDER BY id DESC";

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(results);
    });
});

// 3. PUT - Update Grievance Status
router.put("/:id", (req, res) => {

    const { status } = req.body;
    const { id } = req.params;

    const sql = "UPDATE grievances SET status = ? WHERE id = ?";

    db.query(sql, [status, id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Grievance not found" });
        }

        res.json({ message: "Status updated successfully" });
    });
});

// 4. DELETE - Delete Grievance
router.delete("/:id", (req, res) => {

    const { id } = req.params;

    const sql = "DELETE FROM grievances WHERE id = ?";

    db.query(sql, [id], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({ message: "Grievance not found" });
        }

        res.json({ message: "Grievance deleted successfully" });
    });
});

module.exports = router;
