// Mock Question Bank (Simulating LeetCode/HackerRank)
const QUESTION_BANK = {
    easy: [
        { id: 'e1', type: 'single', question: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n^2)", "O(1)"], correct: 1, source: "LeetCode", explanation: "Binary search divides the search space in half each step, leading to O(log n)." },
        { id: 'e2', type: 'single', question: "Which data structure is LIFO?", options: ["Queue", "Stack", "Array", "Tree"], correct: 1, source: "HackerRank", explanation: "Stack follows Last-In-First-Out (LIFO) principle." },
        { id: 'e3', type: 'single', question: "Value of '2' + 2 in JavaScript?", options: ["4", "22", "NaN", "Error"], correct: 1, source: "HackerRank", explanation: "String concatenation occurs: '2' + '2' = '22'." },
        { id: 'e4', type: 'single', question: "CSS selector for id 'header'?", options: [".header", "#header", "header", "*header"], correct: 1, source: "W3Schools", explanation: "IDs are selected with '#', Classes with '.'." },
        { id: 'e5', type: 'single', question: "HTML tag for a link?", options: ["<link>", "<a>", "<href>", "<url>"], correct: 1, source: "W3Schools", explanation: "The anchor tag <a> defines a hyperlink." },
        { id: 'e6', type: 'single', question: "Git command to stage changes?", options: ["git add", "git commit", "git push", "git init"], correct: 0, source: "Git", explanation: "'git add' stages changes for the next commit." },
        { id: 'e7', type: 'single', question: "Which hook manages state?", options: ["useEffect", "useState", "useContext", "useReducer"], correct: 1, source: "React", explanation: "useState is the primary hook for adding state to functional components." },
        { id: 'e8', type: 'single', question: "Output of 5 == '5'?", options: ["true", "false", "undefined", "error"], correct: 0, source: "JS Basics", explanation: "== performs type coercion, so 5 equals '5'." }
    ],
    medium: [
        { id: 'm1', type: 'multiple', question: "Select all valid React Hooks:", options: ["useState", "useFetch", "useEffect", "useComponent"], correct: [0, 2], source: "React", explanation: "useState and useEffect are built-in hooks. useFetch is likely custom." },
        { id: 'm2', type: 'multiple', question: "Which are block-level elements?", options: ["<div>", "<span>", "<p>", "<img>"], correct: [0, 2], source: "HTML", explanation: "<div> and <p> are block-level; <span> and <img> are inline." },
        { id: 'm3', type: 'multiple', question: "Select valid CSS units:", options: ["px", "rem", "dp", "%"], correct: [0, 1, 3], source: "CSS", explanation: "px, rem, and % are standard CSS units. dp is Android." },
        { id: 'm4', type: 'multiple', question: "Which methods modify the original array?", options: ["map()", "push()", "filter()", "splice()"], correct: [1, 3], source: "JS Array", explanation: "push() and splice() mutate the array. map() and filter() return new arrays." },
        { id: 'm5', type: 'multiple', question: "Select HTTP verbs used for modification:", options: ["GET", "POST", "PUT", "DELETE"], correct: [1, 2, 3], source: "API", explanation: "POST, PUT, DELETE modify data; GET retrieves it." },
        { id: 'm6', type: 'multiple', question: "Which are Falsey values in JS?", options: ["0", "'0'", "null", "undefined"], correct: [0, 2, 3], source: "JS Basics", explanation: "0, null, and undefined are falsey. '0' is a truthy string." }
    ],
    hard: [
        { id: 'h1', type: 'text', question: "What is the hook used for side effects in React?", correct: "useEffect", source: "React", explanation: "useEffect handles side effects like fetching data or DOM manipulation." },
        { id: 'h2', type: 'text', question: "In Big O, linear time complexity is represented as O(___)", correct: "n", source: "Algorithms", explanation: "Linear time grows directly with input size n." },
        { id: 'h3', type: 'text', question: "The process of combining multiple reducers in Redux is called combine___", correct: "Reducers", source: "Redux", explanation: "combineReducers is the standard utility function." },
        { id: 'h4', type: 'text', question: "CSS Flexbox property to align items along the main axis is justify-___", correct: "content", source: "CSS", explanation: "justify-content aligns items along the main axis." }
    ]
};

export const generateAssessment = () => {
    // Select 7 Easy, 5 Medium, 3 Hard (Total 15)
    // Note: User asked for 16, adding 1 extra Hard/Medium if needed to match usually, but sticking to 7/5/3 = 15 for now as per specific distribution request
    const getRandom = (arr, n) => arr.sort(() => 0.5 - Math.random()).slice(0, n);

    const easy = getRandom(QUESTION_BANK.easy, 7);
    const medium = getRandom(QUESTION_BANK.medium, 5);
    const hard = getRandom(QUESTION_BANK.hard, 3);

    return [...easy, ...medium, ...hard];
};

export const analyzeProject = async (projectData) => {
    console.log("AI Agent: Starting analysis on", projectData);

    // Simulate network delay / processing time (2.5 seconds)
    await new Promise(resolve => setTimeout(resolve, 2500));

    // Mock response data
    // This would normally be generated by the LLM based on the code content
    return {
        projectId: Date.now().toString(),
        analysisTimestamp: new Date().toISOString(),
        confidenceScore: 88, // 0-100
        detectedTechStack: ['React', 'Firebase', 'CSS', 'Node.js'],

        // Skills the AI believes the user has based on the code
        verifiedSkills: [
            { id: 's1', name: 'React Component Architecture', level: 'Advanced', confidence: 92 },
            { id: 's2', name: 'State Management (Context API)', level: 'Intermediate', confidence: 85 },
            { id: 's3', name: 'Responsive Design', level: 'Intermediate', confidence: 88 }
        ],

        // Badges earned from this analysis
        earnedBadges: [
            {
                id: 'b1',
                name: 'Skill Verified License',
                tier: 'Gold',
                issuer: 'Gemini AI Agent',
                date: new Date().toISOString().split('T')[0],
                description: 'Project code validated for high-quality standards and best practices.',
                icon: 'Shield',
                licenseId: 'GEM-V-' + Math.floor(Math.random() * 10000)
            }
        ],

        // Assessments recommended to prove the skills further
        recommendedAssessments: [
            { id: 'a1', title: 'Advanced React Patterns', estimatedTime: '25 min', difficulty: 'Hard' },
            { id: 'a2', title: 'Modern CSS Layouts', estimatedTime: '15 min', difficulty: 'Medium' }
        ],

        // Jobs matched to these skills
        matchedJobs: [
            {
                id: 'j1',
                title: 'Frontend Engineer',
                company: 'TechFlow',
                matchPercent: 95,
                salary: '$80k - $120k',
                tags: ['Remote', 'React', 'Startup']
            },
            {
                id: 'j2',
                title: 'UI Developer',
                company: 'Creative Studios',
                matchPercent: 82,
                salary: '$70k - $90k',
                tags: ['Hybrid', 'Design System']
            }
        ]
    };
};
