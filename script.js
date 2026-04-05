const allCourses = [
    { 
        id: 1, title: "Full-Stack Web Development", price: 89.99, rating: 4.8, 
        img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500", 
        chapters: [
            { name: "HTML/CSS Foundations", detail: "Learn Semantic HTML5, Flexbox, and CSS Grid layout techniques." },
            { name: "Modern JavaScript", detail: "Master ES6+ features, Closures, and Asynchronous programming." },
            { name: "React Hooks", detail: "Understanding useEffect, useState, and custom hooks for state management." },
            { name: "Node.js Backend", detail: "Building RESTful APIs with Express and MongoDB integration." }
        ],
        studyPoints: ["Responsive Design", "API Integration", "State Management", "Deployment Strategy"]
    },
    { 
        id: 2, title: "UI/UX Design Masterclass", price: 59.99, rating: 4.7, 
        img: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500", 
        chapters: [
            { name: "Design Theory", detail: "Color theory, typography, and visual hierarchy principles." },
            { name: "Figma Advanced", detail: "Using Auto-layout, Components, and Variants like a pro." },
            { name: "User Testing", detail: "Conducting interviews and creating usability reports." },
            { name: "Prototyping", detail: "Creating high-fidelity interactive flows." }
        ],
        studyPoints: ["Color Psychology", "Auto-Layout Logic", "User Flows", "A/B Testing"]
    },
    { 
        id: 3, title: "Advanced C++ Mastery", price: 79.99, rating: 4.9, 
        img: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=500", 
        chapters: [
            { name: "Memory Mgmt", detail: "Pointers, References, and Stack vs Heap memory." },
            { name: "Templates & STL", detail: "Generic programming and standard container optimization." },
            { name: "Trees/Graphs", detail: "Implementation of non-linear data structures." },
            { name: "Algorithms", detail: "Sorting, Searching, and Dynamic Programming." }
        ],
        studyPoints: ["Dynamic Allocation", "STL Containers", "Time Complexity", "Recursion"]
    },
    { 
        id: 4, title: "Database Systems (SQL)", price: 49.99, rating: 4.6, 
        img: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=500", 
        chapters: [
            { name: "ER Modeling", detail: "Designing relational schemas and entity relationships." },
            { name: "Normalization", detail: "Applying 1NF, 2NF, and 3NF to eliminate redundancy." },
            { name: "Joins & Views", detail: "Complex queries across multiple related tables." },
            { name: "Procedures", detail: "Writing stored procedures and database triggers." }
        ],
        studyPoints: ["Schema Design", "Constraint Logic", "Query Optimization", "ACID Properties"]
    },
    { 
        id: 5, title: "Python for AI", price: 94.99, rating: 4.8, 
        img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=500", 
        chapters: [
            { name: "NumPy Basics", detail: "Vectorized operations and multi-dimensional arrays." },
            { name: "Data Cleaning", detail: "Handling missing data using Pandas dataframes." },
            { name: "Neural Nets", detail: "Introduction to Perceptrons and Backpropagation." },
            { name: "Computer Vision", detail: "Image processing using OpenCV and CNNs." }
        ],
        studyPoints: ["Linear Regression", "Tensors", "Training Loops", "Model Evaluation"]
    },
    { 
        id: 6, title: "Mobile App Dev", price: 69.99, rating: 4.7, 
        img: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=500", 
        chapters: [
            { name: "Dart Intro", detail: "Strongly typed language basics for Flutter." },
            { name: "Flutter Widgets", detail: "Building UI with Scaffold, Container, and ListViews." },
            { name: "Firebase", detail: "Real-time database and User Authentication." },
            { name: "App Store Ops", detail: "Preparing and deploying apps for iOS and Android." }
        ],
        studyPoints: ["Stateless Widgets", "Cloud Storage", "Native Features", "UX Design"]
    }
];

const createCard = (c, isDashboard = false) => `
    <div class="course-card" onclick="showDetails(${c.id}, ${isDashboard})">
        <img src="${c.img}">
        <div class="card-content">
            <h3>${c.title}</h3>
            ${isDashboard ? `<div class="progress-bar"><div class="progress-fill" style="width: 45%"></div></div>` : `<div style="color:#fbbf24">★ ${c.rating}</div>`}
            <div style="font-weight:700; color:var(--primary); margin-top:0.5rem">${isDashboard ? 'Continue Learning' : '$' + c.price}</div>
        </div>
    </div>
`;

// Update the 'pages' object in script.js
const pages = {
    home: () => `
        <div class="hero-wrapper">
            <h1><i class="fas fa-rocket icon"></i>Learn Without <span class="gradient-text">Limits</span></h1>
            <button class="btn-enroll" onclick="navigate('courses')">
                <i class="fas fa-compass"></i> Explore Catalog
            </button>
        </div>
        <div class="courses-section">
            <h2><i class="fas fa-fire icon"></i>Featured Courses</h2>
            <div class="course-grid">${allCourses.slice(0,3).map(c => createCard(c)).join('')}</div>
        </div>`,
    
    courses: () => `
        <div class="courses-section">
            <h2><i class="fas fa-graduation-cap icon"></i>All Courses</h2>
            <div class="course-grid">${allCourses.map(c => createCard(c)).join('')}</div>
        </div>`,
    
    dashboard: () => {
        const en = JSON.parse(localStorage.getItem('enrolled')) || [];
        const my = allCourses.filter(c => en.includes(c.id));
        return `
            <div class="courses-section">
                <h2><i class="fas fa-chalkboard-teacher icon"></i>My Learning</h2>
                <div class="course-grid">
                    ${my.length > 0 ? my.map(c => createCard(c, true)).join('') : '<p>No courses enrolled.</p>'}
                </div>
            </div>`;
    }
};

function showDetails(id, fromDashboard = false) {
    const course = allCourses.find(c => c.id === id);
    const isEnrolled = (JSON.parse(localStorage.getItem('enrolled')) || []).includes(id);

    document.getElementById('content').innerHTML = `
        <div class="detail-container">
            <span class="back-link" onclick="navigate('${fromDashboard ? 'dashboard' : 'courses'}')">
                <i class="fas fa-arrow-left"></i> Back
            </span>
            
            <div class="course-header">
                <img src="${course.img}" class="header-img">
                <div class="header-text">
                    <h1>${course.title}</h1>
                    <div style="color:#fbbf24; font-size:1.2rem; margin-top:0.5rem">★★★★★</div>
                </div>
            </div>

            <div class="info-grid">
                <div class="info-box"><h3>Course Overview</h3><p>${course.studyPoints.join(" • ")}</p></div>
                <div class="info-box"><h3>Study Goals</h3><ul style="list-style:none">${course.studyPoints.map(s => `<li>✓ ${s}</li>`).join('')}</ul></div>
            </div>

            <h3 style="margin-top:2.5rem">Detailed Curriculum</h3>
            <div class="curriculum-list">
                ${course.chapters.map((ch, i) => `
                    <div class="curriculum-item" style="flex-direction:column; align-items:start">
                        <div style="display:flex; gap:10px"><strong>0${i+1}</strong> <strong>${ch.name}</strong></div>
                        <p style="font-size:0.85rem; color:var(--text-muted); margin-top:5px; margin-left:2.5rem">${ch.detail}</p>
                    </div>
                `).join('')}
            </div>

            ${!fromDashboard && isEnrolled ? `
                <div class="enrollment-footer-card" style="border-color:#10b981">
                    <h2 style="color:#10b981">You are Enrolled!</h2>
                    <p style="margin:1rem 0">Start learning where you left off.</p>
                    <button class="btn-enroll" onclick="navigate('dashboard')">Go to Dashboard</button>
                </div>
            ` : ''}

            ${!isEnrolled ? `
                <div class="enrollment-footer-card">
                    <div class="price-tag">$${course.price}</div>
                    <button class="btn-enroll" onclick="openEnrollModal(${course.id})">Enroll Now</button>
                </div>
            ` : ''}
        </div>`; 
    window.scrollTo(0,0);
}

function openEnrollModal(id) {
    const course = allCourses.find(c => c.id === id);
    document.getElementById('modal').classList.add('active');
    // CLEANED: Only Enrollment logic, no Login inputs
    document.getElementById('modalContent').innerHTML = `
        <div style="font-size:3rem; margin-bottom:1rem">🎒</div>
        <h2>Join this Course</h2>
        <p style="margin:1rem 0 2rem; color:var(--text-muted)">Add <strong>${course.title}</strong> to your dashboard.</p>
        <button class="btn-enroll" style="width:100%" onclick="saveEnroll(${course.id})" id="eBtn">Confirm Enrollment</button>
    `;
}

function saveEnroll(id) {
    document.getElementById('eBtn').innerText = "Enrolling...";
    setTimeout(() => {
        let en = JSON.parse(localStorage.getItem('enrolled')) || [];
        if(!en.includes(id)) { en.push(id); localStorage.setItem('enrolled', JSON.stringify(en)); }
        closeModal();
        const t = document.getElementById('toast');
        t.classList.add('show');
        navigate('dashboard');
        setTimeout(() => t.classList.remove('show'), 3000);
    }, 1000);
}

function closeModal() { document.getElementById('modal').classList.remove('active'); }
function navigate(tab) {
    document.getElementById('content').innerHTML = pages[tab]();
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.toggle('active', a.dataset.tab === tab));
    window.scrollTo(0,0);
}

document.querySelectorAll('.nav-links a').forEach(a => a.onclick = (e) => { e.preventDefault(); navigate(a.dataset.tab); });
navigate('home');