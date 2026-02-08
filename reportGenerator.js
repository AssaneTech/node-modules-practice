function generateReport(name, scores) {
    const average = scores.reduce((a, b) => a + b, 0) / scores.length;

    const status = average >= 10 ? "Pass" : "Fail";

    return `
Student: ${name}
Average Score: ${average.toFixed(2)}
Status: ${status}
`;
}

module.exports = generateReport;
