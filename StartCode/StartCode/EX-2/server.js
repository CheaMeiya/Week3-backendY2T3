// server.js
import express from ('express');
import courses from "./course.js";
const app = express();
const PORT = 3000;

// Route: GET /departments/:dept/courses
app.get('/departments/:dept/courses', (req, res) => {
    const { dept } = req.params;
    const { level, minCredits, maxCredits, semester, instructor } = req.query;
    // Implementing the filter logic
    // Hint: Use the filter method to filter the courses array based on the provided criteria
    if (
        minCredits && maxCredits && Number(minCredits) > NUmber (maxCredits)
    ){
       return res.status(400).json({
        message: "Invalid credit range"
       });
    }

    //filter courses
    let result = courses.filter(course =>
        course.department === dept
    );

    //filter by level
    if (level) {
        results = results.filter(course =>
            course.level === level
        );
    }

    //filter by minimum credits
    if (minCredits) {
        results = results.filter(
            course => course.credits >= Number(minCredits)
        );
    }

    // Filter by maximum credits
    if (maxCredits) {
        results = results.filter(
            course => course.credits <= Number(maxCredits)
        );
    }

    // Filter by semester
    if (semester) {
        results = results.filter(
            course => course.semester === semester
        );
    }

    // Filter by instructor
    if (instructor) {
        results = results.filter(course =>
            course.instructor
                .toLowerCase()
                .includes(instructor.toLowerCase())
        );
    }

    // No matching courses
    if (results.length === 0) {
        return res.json({
            message: "No matching courses found",
            results: []
        });
    }

    // Response
    res.json({
        results,
        meta: {
            total: results.length
        }
    });
});
    
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
