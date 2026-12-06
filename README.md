# lab_6
**Name:** Jasur
**Enrolment number:** A85204925014
**P (password min length):** 6
**M (name max characters):** 25
**S (students in JSON):** 6
**K (my marks):** 40
**T (pass mark):** 44
**C (accent colour):** Xanadu `#738678`
**Repo:** csit248-portal-5014

## Reflection

The bug that cost me the most time was `fetch("students.json")` failing with `TypeError: Failed to fetch` because I had opened `board.html` directly from the file system. I found it by noticing the address bar started with `file://` and the console error pointed at the `await fetch` line, and switching to the VS Code Live Server over `http://` fixed it. With another hour I would add a `localStorage` "remember me" checkbox so board.html greets the student even without the `?name=` parameter in the URL.
