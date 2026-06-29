// InternHub Pro - Core State and Interactive Engine

// Helper to format dates
const getPastDate = (daysAgo) => {
    const d = new Date();
    d.setDate(d.getDate() - daysAgo);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

// Initial Mock Data Structure
const DEFAULT_DATABASE = {
    users: [
        { id: "std_alex", name: "Alex Rivera", role: "student", email: "alex.rivera@university.edu", major: "Clinical Psychology", completedHours: 320, targetHours: 380, applicationsCount: 12, interviews: 4, photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=120" },
        { id: "fac_sarah", name: "Dr. Sarah Jenkins", role: "faculty", email: "sarah.jenkins@university.edu", department: "Health & Clinical Sciences", placementRate: "84%", activeLeads: 142, avgResponse: "1.8d", photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120" },
        { id: "emp_nova", name: "Nova Dynamics", role: "employer", email: "recruiting@novadynamics.com", industry: "Biotechnology & R&D", representative: "Marcus Vance", logoBg: "#4f46e5", photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=120" },
        { id: "usr_admin", name: "System Admin", role: "admin", email: "admin@internhub.org", department: "Placements Office", photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=120" }
    ],
    jobs: [
        {
            id: "job_stellar_ux",
            title: "UX Research Intern",
            company: "Stellar Digital Systems",
            location: "San Francisco, CA (Hybrid)",
            type: "Hybrid",
            duration: "6 Months",
            stipend: 6000,
            stipendDisplay: "$6,000 / mo",
            tags: ["Hot Opportunity", "Design", "UI/UX"],
            image: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&q=80&w=600",
            description: "We are seeking a UX Research Intern to help shape the future of our digital health products. You will work closely with senior designers, conduct user interviews, translate observations into actionable insights, and validate design concepts through usability testing.",
            requirements: "Basic understanding of design systems, excellent communication skills, and familiarity with Figma. Background in Psychology, Human-Computer Interaction, or Design is a plus."
        },
        {
            id: "job_vertex_swe",
            title: "Software Engineer Intern",
            company: "Vertex Solutions",
            location: "Remote (US/Canada)",
            type: "Remote",
            duration: "3 Months",
            stipend: 5500,
            stipendDisplay: "$5,500 / mo",
            tags: ["Remote", "Coding", "React"],
            image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600",
            description: "Join our agile engineering team as a Software Engineer Intern. You will contribute directly to core features, write production-ready React and Node.js code, participate in code reviews, and learn standard Devops practices.",
            requirements: "Proficiency in JavaScript or TypeScript, basic SQL knowledge, and understanding of Git. Open to Computer Science or Software Engineering students."
        },
        {
            id: "job_insight_ds",
            title: "Data Science Intern",
            company: "Insight AI Labs",
            location: "San Francisco, CA (Hybrid)",
            type: "Hybrid",
            duration: "6 Months",
            stipend: 4800,
            stipendDisplay: "$4,800 / mo",
            tags: ["New", "AI & ML", "Python"],
            image: "https://images.unsplash.com/photo-1527474305487-b87b222841cc?auto=format&fit=crop&q=80&w=600",
            description: "Insight AI Labs is looking for a Data Science Intern. You will design, build, and deploy ML algorithms to analyze dataset patterns, optimize database pipelines, and construct interactive performance dashboards.",
            requirements: "Knowledge of Python (Pandas, NumPy, Scikit-learn), basic SQL, and data visualization tools. Academic focus in Data Science, Statistics, or Math."
        },
        {
            id: "job_morgan_ib",
            title: "Investment Banking Analyst",
            company: "Morgan & Chase Group",
            location: "New York, NY (On-site)",
            type: "On-site",
            duration: "10 Weeks",
            stipend: 4800, // Equates to total package values
            stipendDisplay: "$12,000 total",
            tags: ["Finance Major", "Summer"],
            image: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=600",
            description: "Our intensive summer program offers interns an authentic analyst experience. You will construct complex financial models, conduct industry valuations, assist in pitch-book assembly, and interact with global clients.",
            requirements: "Strong analytical capability, advanced Microsoft Excel skills, and a solid understanding of corporate finance."
        },
        {
            id: "job_pulse_motion",
            title: "Motion Design Intern",
            company: "Pulse Creative Agency",
            location: "Remote",
            type: "Remote",
            duration: "3-6 Months",
            stipend: 3500,
            stipendDisplay: "$3,500 / mo",
            tags: ["Adobe Creative Suite", "Art"],
            image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=600",
            description: "Collaborate with art directors to build cinematic animations, motion graphics, and video advertisements for leading brands. You'll participate in creative brainstorming sessions from concept boarding to final render assets.",
            requirements: "Experience with Adobe After Effects, Premiere Pro, and Illustrator. Portfolio showing motion reels is mandatory."
        }
    ],
    applications: [
        {
            id: "app_1",
            jobId: "job_stellar_ux",
            studentId: "std_alex",
            studentName: "Alex Rivera",
            studentMajor: "Clinical Psychology",
            company: "St Jude Medical Research Center",
            title: "Senior Clinical Analyst",
            status: "Interview Scheduled",
            dateApplied: getPastDate(14),
            resumeName: "alex_rivera_resume.pdf",
            coverLetter: "I am passionate about applying psychology paradigms to clinical data metrics...",
            employerRemarks: "Impressive background in behavioral sciences. Interview scheduled for Thursday.",
            feedback: "Interview booked: Oct 15, 10:00 AM via Zoom."
        },
        {
            id: "app_2",
            jobId: "job_vertex_swe",
            studentId: "std_alex",
            studentName: "Alex Rivera",
            studentMajor: "Clinical Psychology",
            company: "Global Health Pharmaceuticals",
            title: "Pharmacy Resident (Grade A)",
            status: "Review in Progress",
            dateApplied: getPastDate(10),
            resumeName: "alex_rivera_resume.pdf",
            coverLetter: "Eager to explore clinical operations and pharmacy log compliance workflows...",
            employerRemarks: "Under initial assessment by our pharmacology board.",
            feedback: "Awaiting supervisor's portfolio verification."
        },
        {
            id: "app_3",
            jobId: "job_insight_ds",
            studentId: "std_alex",
            studentName: "Alex Rivera",
            studentMajor: "Clinical Psychology",
            company: "City Children's Hospital",
            title: "Pediatric Care Intern",
            status: "Under Consideration",
            dateApplied: getPastDate(20),
            resumeName: "alex_rivera_resume.pdf",
            coverLetter: "My goal is to support clinical operations and youth behavioral progress tracker templates...",
            employerRemarks: "Background check cleared. Reviewing medical certifications.",
            feedback: "Pending advisory grade assessment validation."
        }
    ],
    logs: [
        {
            id: "log_1",
            studentId: "std_james",
            studentName: "James Aris",
            studentMajor: "BSc Computer Science",
            company: "TechSoft",
            title: "Week 12 Reflexive Journal",
            content: "Successfully implemented the multi-tenant caching mechanism for database pipelines. Investigated load spikes and reduced latency by 35%. Handled challenges regarding concurrency locks by introducing redis token systems.",
            hours: 8,
            date: getPastDate(0),
            timeAgo: "2 hours ago",
            status: "Pending",
            advisorRemarks: "",
            employerRemarks: ""
        },
        {
            id: "log_2",
            studentId: "std_maya",
            studentName: "Maya Zhu",
            studentMajor: "BSc Biochemistry",
            company: "BioCore",
            title: "Technical Log: Phase 4",
            content: "Conducted chemical assay synthesis for sample tests. Prepared 25 calibration reports under supervision. Encountered problems with centrifuge calibration but resolved this after verifying temperature settings.",
            hours: 6,
            date: getPastDate(0),
            timeAgo: "5 hours ago",
            status: "Pending",
            advisorRemarks: "",
            employerRemarks: ""
        },
        {
            id: "log_3",
            studentId: "std_leo",
            studentName: "Leo V.",
            studentMajor: "MSc Aerospace",
            company: "AeroDynamics",
            title: "Mid-term Self Eval",
            content: "Completed CFD aerodynamic simulations on vertical tail assemblies. Shared reports with structural engineers. Discussed findings regarding stabilizer stress levels.",
            hours: 8,
            date: getPastDate(1),
            timeAgo: "Yesterday",
            status: "Pending",
            advisorRemarks: "",
            employerRemarks: ""
        },
        {
            id: "log_alex_1",
            studentId: "std_alex",
            studentName: "Alex Rivera",
            studentMajor: "Clinical Psychology",
            company: "St Jude Medical Research Center",
            title: "Clinical Analysis Log - Day 84",
            content: "Administered patient wellness check questionnaires under clinical supervision. Recorded behavior progress charts and compiled spreadsheet logs. All client files were cross-checked and locked securely.",
            hours: 8,
            date: getPastDate(2),
            timeAgo: "3 days ago",
            status: "Approved",
            advisorRemarks: "Excellent compliance tracking. Keep maintaining confidentiality protocols.",
            employerRemarks: "Very detail-oriented and professional behavior."
        },
        {
            id: "log_alex_2",
            studentId: "std_alex",
            studentName: "Alex Rivera",
            studentMajor: "Clinical Psychology",
            company: "St Jude Medical Research Center",
            title: "Patient Intake Review",
            content: "Shadowed lead clinical counselor during intake diagnostic reviews. Analyzed records, compiled history details, and wrote notes mapping diagnostic DSM-5 references.",
            hours: 6,
            date: getPastDate(5),
            timeAgo: "6 days ago",
            status: "Approved",
            advisorRemarks: "Strong application of psychopathology frameworks.",
            employerRemarks: "Alex showed insightful contributions to the team during intake."
        }
    ],
    studentActivities: [
        { name: "Elena Larsson", major: "BSc Data Science", company: "Nova Dynamics", position: "Senior Intern", status: "Active", progress: 75, statusClass: "badge-active" },
        { name: "Marcus Kael", major: "BA International Relations", company: "Global Envoy", position: "Policy Analyst", status: "Onboarding", progress: 30, statusClass: "badge-onboarding" },
        { name: "Sarah O'Connell", major: "MSc Bio Engineering", company: "Vanguard Lab", position: "Research Lead", status: "Action Needed", progress: 45, statusClass: "badge-warning" }
    ],
    milestones: [
        { date: "14", month: "OCT", title: "Final Site Visit: Group A", desc: "All engineering placements" },
        { date: "18", month: "OCT", title: "Industry Networking Mixer", desc: "Grand Hall - 6:00 PM" },
        { date: "25", month: "OCT", title: "Spring Applications Open", desc: "Batch 2025/2026" }
    ]
};

// State Controller
class AppState {
    constructor() {
        this.data = this.loadData();
        this.currentRole = localStorage.getItem("uig_current_role") || "student"; // Default role
        this.currentView = localStorage.getItem(`uig_current_view_${this.currentRole}`) || "dashboard"; // Default view
        
        // Active student context (Alex Rivera)
        this.studentUser = this.data.users.find(u => u.id === "std_alex");
        // Active faculty context (Dr. Sarah Jenkins)
        this.facultyUser = this.data.users.find(u => u.id === "fac_sarah");
        // Active employer context (Nova Dynamics)
        this.employerUser = this.data.users.find(u => u.id === "emp_nova");
        // Active admin context (System Admin)
        this.adminUser = this.data.users.find(u => u.id === "usr_admin");
    }

    loadData() {
        const stored = localStorage.getItem("uig_database");
        if (stored) {
            try {
                return JSON.parse(stored);
            } catch (e) {
                console.error("Error parsing stored DB, resetting...", e);
            }
        }
        this.saveData(DEFAULT_DATABASE);
        return JSON.parse(JSON.stringify(DEFAULT_DATABASE));
    }

    saveData(db) {
        localStorage.setItem("uig_database", JSON.stringify(db || this.data));
    }

    setRole(role) {
        this.currentRole = role;
        localStorage.setItem("uig_current_role", role);
        this.currentView = localStorage.getItem(`uig_current_view_${role}`) || "dashboard";
        this.renderAll();
    }

    setView(view) {
        this.currentView = view;
        localStorage.setItem(`uig_current_view_${this.currentRole}`, view);
        this.renderAll();
    }

    getCurrentUser() {
        if (this.currentRole === "student") return this.studentUser;
        if (this.currentRole === "faculty") return this.facultyUser;
        if (this.currentRole === "employer") return this.employerUser;
        return this.adminUser;
    }

    // Mutators
    addJob(jobData) {
        const newJob = {
            id: `job_${Date.now()}`,
            title: jobData.title,
            company: this.getCurrentUser().name,
            location: jobData.location,
            type: jobData.type,
            duration: jobData.duration,
            stipend: parseFloat(jobData.stipend) || 0,
            stipendDisplay: `$${parseFloat(jobData.stipend).toLocaleString()} / mo`,
            tags: [jobData.type, jobData.duration].concat(jobData.tags || []),
            image: jobData.image || "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=600",
            description: jobData.description,
            requirements: jobData.requirements
        };
        this.data.jobs.unshift(newJob);
        this.saveData();
        this.renderAll();
    }

    applyToJob(jobId, applicationDetails) {
        const job = this.data.jobs.find(j => j.id === jobId);
        if (!job) return;

        const newApp = {
            id: `app_${Date.now()}`,
            jobId: jobId,
            studentId: this.studentUser.id,
            studentName: this.studentUser.name,
            studentMajor: this.studentUser.major,
            company: job.company,
            title: job.title,
            status: "Pending",
            dateApplied: getPastDate(0),
            resumeName: applicationDetails.resumeName || "alex_rivera_resume.pdf",
            coverLetter: applicationDetails.coverLetter || "",
            employerRemarks: "",
            feedback: "Application submitted. Under employer review."
        };

        this.data.applications.unshift(newApp);
        this.studentUser.applicationsCount += 1;
        this.saveData();
        this.renderAll();
    }

    addLog(logDetails) {
        const newLog = {
            id: `log_${Date.now()}`,
            studentId: this.studentUser.id,
            studentName: this.studentUser.name,
            studentMajor: this.studentUser.major,
            company: this.data.applications.find(a => a.studentId === this.studentUser.id && (a.status === "Approved" || a.status === "Interview Scheduled" || a.status === "Review in Progress"))?.company || "St Jude Medical Research Center",
            title: logDetails.title,
            content: logDetails.content,
            hours: parseFloat(logDetails.hours) || 0,
            date: getPastDate(0),
            timeAgo: "Just now",
            status: "Pending",
            advisorRemarks: "",
            employerRemarks: ""
        };

        this.data.logs.unshift(newLog);
        this.saveData();
        this.renderAll();
    }

    updateLogStatus(logId, status, remarks) {
        const log = this.data.logs.find(l => l.id === logId);
        if (!log) return;

        log.status = status;
        if (this.currentRole === "faculty") {
            log.advisorRemarks = remarks;
        } else if (this.currentRole === "employer") {
            log.employerRemarks = remarks;
        }

        // If approved and it is student's log, increase completed hours
        if (status === "Approved" && log.studentId === "std_alex") {
            this.studentUser.completedHours = Math.min(this.studentUser.targetHours, this.studentUser.completedHours + log.hours);
        }

        this.saveData();
        this.renderAll();
    }

    updateApplicationStatus(appId, status, remarks) {
        const app = this.data.applications.find(a => a.id === appId);
        if (!app) return;

        app.status = status;
        app.employerRemarks = remarks;

        if (status === "Interview Scheduled") {
            app.feedback = `Interview scheduled. Employer note: ${remarks}`;
            if (app.studentId === "std_alex") {
                this.studentUser.interviews += 1;
            }
        } else if (status === "Approved") {
            app.feedback = `Offer extended! Employer note: ${remarks}`;
        } else {
            app.feedback = remarks;
        }

        this.saveData();
        this.renderAll();
    }

    addUser(user) {
        this.data.users.push(user);
        this.saveData();
        this.renderAll();
    }

    // Render orchestrator
    renderAll() {
        console.log(`Rendering View: ${this.currentRole} -> ${this.currentView}`);
        
        // Update top bar role switcher active button
        document.querySelectorAll(".role-btn").forEach(btn => {
            if (btn.getAttribute("onclick").includes(this.currentRole)) {
                btn.classList.add("active");
            } else {
                btn.classList.remove("active");
            }
        });

        // Update shell layout based on role
        document.body.className = `role-${this.currentRole}`;
        
        // Update user panel info
        const user = this.getCurrentUser();
        const navAvatars = document.querySelectorAll(".profile-avatar-img");
        navAvatars.forEach(img => img.src = user.photo);
        
        const navNames = document.querySelectorAll(".profile-username");
        navNames.forEach(span => span.textContent = user.name);

        const portalTitle = document.querySelector(".portal-role-title");
        if (portalTitle) {
            portalTitle.textContent = `${this.currentRole.charAt(0).toUpperCase() + this.currentRole.slice(1)} Portal`;
        }
        
        // Toggle Sidebar Nav highlights
        document.querySelectorAll(".sidebar-menu-item").forEach(item => {
            const view = item.getAttribute("data-view");
            if (view === this.currentView) {
                item.classList.add("active");
            } else {
                item.classList.remove("active");
            }
        });

        // Hide all major portals
        document.querySelectorAll(".portal-container").forEach(el => el.classList.remove("active"));
        
        // Show current portal
        const activePortal = document.querySelector(`#portal-${this.currentRole}`);
        if (activePortal) {
            activePortal.classList.add("active");
            
            // Hide all sub-views in active portal
            activePortal.querySelectorAll(".view-section").forEach(el => el.classList.remove("active"));
            
            // Show current view-section
            const activeView = activePortal.querySelector(`.view-${this.currentView}`);
            if (activeView) {
                activeView.classList.add("active");
            }
        }

        // Render data-driven subcomponents
        this.renderRoleSpecifics();
        
        // Re-init lucide icons for dynamic elements
        if (window.lucide) {
            window.lucide.createIcons();
        }
    }

    renderRoleSpecifics() {
        if (this.currentRole === "student") {
            this.renderStudentView();
        } else if (this.currentRole === "faculty") {
            this.renderFacultyView();
        } else if (this.currentRole === "employer") {
            this.renderEmployerView();
        } else if (this.currentRole === "admin") {
            this.renderAdminView();
        }
    }

    // ==========================================
    // RENDER: STUDENT PORTAL
    // ==========================================
    renderStudentView() {
        // Update dashboard statistics
        document.getElementById("std-stat-applications").textContent = String(this.studentUser.applicationsCount).padStart(2, '0');
        document.getElementById("std-stat-interviews").textContent = String(this.studentUser.interviews).padStart(2, '0');
        document.getElementById("std-stat-hours").textContent = this.studentUser.completedHours;

        // Progress bar percentage
        const progressPct = Math.round((this.studentUser.completedHours / this.studentUser.targetHours) * 100);
        document.getElementById("std-logbook-pct").textContent = `${progressPct}%`;
        document.getElementById("std-logbook-bar").style.width = `${progressPct}%`;
        document.getElementById("std-logbook-hours-desc").textContent = `${this.studentUser.completedHours} Hours Completed out of ${this.studentUser.targetHours}`;

        // Timeline of Active Applications
        const appTimeline = document.getElementById("std-timeline-applications");
        if (appTimeline) {
            const alexApps = this.data.applications.filter(a => a.studentId === "std_alex");
            if (alexApps.length === 0) {
                appTimeline.innerHTML = `<p class="empty-state-text">No active applications found. Check the Internship Search tab.</p>`;
            } else {
                appTimeline.innerHTML = alexApps.slice(0, 3).map(app => {
                    let statusClass = "status-tag-pending";
                    if (app.status === "Interview Scheduled") statusClass = "status-tag-interview";
                    if (app.status === "Review in Progress") statusClass = "status-tag-review";
                    if (app.status === "Under Consideration") statusClass = "status-tag-consideration";
                    if (app.status === "Approved") statusClass = "status-tag-approved";
                    if (app.status === "Rejected") statusClass = "status-tag-rejected";

                    return `
                        <div class="timeline-item" onclick="appState.showApplicationModal('${app.id}')">
                            <div class="timeline-marker"></div>
                            <div class="timeline-content">
                                <div class="timeline-header">
                                    <h4>${app.title}</h4>
                                    <span class="status-tag ${statusClass}">${app.status}</span>
                                </div>
                                <p class="timeline-company">${app.company}</p>
                                <p class="timeline-date">Applied ${app.dateApplied}</p>
                            </div>
                        </div>
                    `;
                }).join("");
            }
        }

        // Recommended Placements Carousel
        const recContainer = document.getElementById("std-recommendations-list");
        if (recContainer) {
            const recommendedJobs = this.data.jobs.slice(0, 3);
            recContainer.innerHTML = recommendedJobs.map(job => {
                const badge = job.tags.includes("Hot Opportunity") ? '<span class="rec-badge-hot">High Match</span>' : '<span class="rec-badge-new">New</span>';
                return `
                    <div class="rec-card" onclick="appState.showJobDetailsModal('${job.id}')">
                        <div class="rec-card-image" style="background-image: linear-gradient(to bottom, rgba(0,0,0,0.1), rgba(0,0,0,0.7)), url('${job.image}')">
                            ${badge}
                        </div>
                        <div class="rec-card-body">
                            <span class="rec-card-company">${job.company}</span>
                            <h4 class="rec-card-title">${job.title}</h4>
                            <p class="rec-card-desc">${job.description.substring(0, 85)}...</p>
                            <div class="rec-card-footer">
                                <span class="rec-card-location"><i data-lucide="map-pin"></i> ${job.location}</span>
                                <button class="btn btn-outline btn-sm">Apply Now</button>
                            </div>
                        </div>
                    </div>
                `;
            }).join("");
        }

        // Render Logbooks tab inside Student view
        const studentLogList = document.getElementById("student-logs-list");
        if (studentLogList) {
            const alexLogs = this.data.logs.filter(l => l.studentId === "std_alex");
            if (alexLogs.length === 0) {
                studentLogList.innerHTML = `<p class="empty-state-text">No work logs submitted yet.</p>`;
            } else {
                studentLogList.innerHTML = alexLogs.map(log => {
                    let badgeClass = "badge-onboarding";
                    if (log.status === "Approved") badgeClass = "badge-active";
                    if (log.status === "Action Needed") badgeClass = "badge-warning";
                    return `
                        <div class="log-entry-card">
                            <div class="log-card-header">
                                <div>
                                    <h3>${log.title}</h3>
                                    <p class="log-meta">Logged: ${log.date} &bull; <i data-lucide="clock"></i> ${log.hours} Hours &bull; ${log.company}</p>
                                </div>
                                <span class="status-badge ${badgeClass}">${log.status}</span>
                            </div>
                            <p class="log-text">${log.content}</p>
                            ${log.advisorRemarks ? `
                                <div class="feedback-bubble faculty-feedback">
                                    <div class="feedback-author">
                                        <i data-lucide="graduation-cap"></i>
                                        <span>Faculty Guidance (Dr. Sarah Jenkins):</span>
                                    </div>
                                    <p class="feedback-text">"${log.advisorRemarks}"</p>
                                </div>
                            ` : ''}
                            ${log.employerRemarks ? `
                                <div class="feedback-bubble employer-feedback">
                                    <div class="feedback-author">
                                        <i data-lucide="briefcase"></i>
                                        <span>Supervisor Feedback:</span>
                                    </div>
                                    <p class="feedback-text">"${log.employerRemarks}"</p>
                                </div>
                            ` : ''}
                        </div>
                    `;
                }).join("");
            }
        }

        // Render Opportunities Search View
        this.renderStudentOpportunities();
    }

    renderStudentOpportunities() {
        const searchInput = document.getElementById("job-search-input")?.value.toLowerCase() || "";
        const workModes = Array.from(document.querySelectorAll("input[name='workmode']:checked")).map(el => el.value);
        const stipendMin = parseInt(document.getElementById("stipend-range-slider")?.value || "0");
        
        const jobsList = document.getElementById("jobs-listings-results");
        if (!jobsList) return;

        // Update range label value
        const rangeLabel = document.getElementById("stipend-range-val");
        if (rangeLabel) {
            rangeLabel.textContent = `$${parseInt(document.getElementById("stipend-range-slider")?.value).toLocaleString()}+`;
        }

        const filteredJobs = this.data.jobs.filter(job => {
            const matchesSearch = job.title.toLowerCase().includes(searchInput) || job.company.toLowerCase().includes(searchInput) || job.description.toLowerCase().includes(searchInput);
            const matchesMode = workModes.length === 0 || workModes.includes(job.type);
            const matchesStipend = job.stipend >= stipendMin;
            return matchesSearch && matchesMode && matchesStipend;
        });

        if (filteredJobs.length === 0) {
            jobsList.innerHTML = `<div class="empty-state-card"><p>No opportunities match your search criteria. Try loosening filters.</p></div>`;
            return;
        }

        jobsList.innerHTML = filteredJobs.map(job => {
            const hasApplied = this.data.applications.some(a => a.jobId === job.id && a.studentId === "std_alex");
            const btnText = hasApplied ? "Applied" : "Apply Now";
            const btnClass = hasApplied ? "btn-secondary" : "btn-primary";
            const isHot = job.tags.includes("Hot Opportunity") ? '<span class="card-badge bg-hot">Featured</span>' : '';

            return `
                <div class="job-list-card">
                    <div class="job-card-logo">
                        <div class="avatar-fallback" style="background-color: var(--primary)">
                            ${job.company.substring(0,2).toUpperCase()}
                        </div>
                    </div>
                    <div class="job-card-details">
                        <div class="job-card-meta-top">
                            <span class="job-company-name">${job.company}</span>
                            ${isHot}
                        </div>
                        <h3 class="job-title-link" onclick="appState.showJobDetailsModal('${job.id}')">${job.title}</h3>
                        <p class="job-desc-snippet">${job.description.substring(0, 140)}...</p>
                        <div class="job-tags-group">
                            <span class="job-tag"><i data-lucide="clock"></i> ${job.duration}</span>
                            <span class="job-tag"><i data-lucide="dollar-sign"></i> ${job.stipendDisplay}</span>
                            <span class="job-tag"><i data-lucide="map-pin"></i> ${job.location}</span>
                        </div>
                    </div>
                    <div class="job-card-actions">
                        <button class="bookmark-btn" title="Bookmark opportunity"><i data-lucide="bookmark"></i></button>
                        <button class="btn ${btnClass} btn-sm" onclick="appState.showJobDetailsModal('${job.id}')" ${hasApplied ? 'disabled' : ''}>${btnText}</button>
                    </div>
                </div>
            `;
        }).join("");
    }

    // ==========================================
    // RENDER: FACULTY PORTAL
    // ==========================================
    renderFacultyView() {
        // Pending Logs review list
        const pendingLogsList = document.getElementById("faculty-pending-logs");
        if (pendingLogsList) {
            const pendingLogs = this.data.logs.filter(l => l.status === "Pending");
            if (pendingLogs.length === 0) {
                pendingLogsList.innerHTML = `<div class="empty-state-card mini"><p>All student journals are up to date! 🎉</p></div>`;
            } else {
                pendingLogsList.innerHTML = pendingLogs.map(log => `
                    <div class="pending-log-card">
                        <div class="pending-log-header">
                            <div>
                                <h4>${log.title}</h4>
                                <p class="student-subtitle">${log.studentName} &bull; ${log.company}</p>
                            </div>
                            <span class="log-time-badge">${log.timeAgo}</span>
                        </div>
                        <p class="log-snippet">"${log.content.substring(0, 100)}..."</p>
                        <div class="pending-card-actions">
                            <button class="btn btn-primary btn-xs" onclick="appState.quickApproveLog('${log.id}')">Quick Approve</button>
                            <button class="btn btn-outline btn-xs" onclick="appState.showReviewLogModal('${log.id}')">Review Detail</button>
                        </div>
                    </div>
                `).join("");
            }
        }

        // Student Progress Table
        const studentActivityTable = document.getElementById("faculty-student-activity");
        if (studentActivityTable) {
            const departmentFilter = document.querySelector(".dept-btn.active")?.getAttribute("data-dept") || "ALL";
            
            // Filter students
            let filteredStudents = this.data.studentActivities;
            if (departmentFilter !== "ALL") {
                // Mock filtering - we associate prefixes
                if (departmentFilter === "ENG") filteredStudents = this.data.studentActivities.filter(s => s.major.includes("Science") || s.major.includes("Engineering"));
                if (departmentFilter === "MED") filteredStudents = this.data.studentActivities.filter(s => s.major.includes("Bio"));
                // Rest just displays all for demo
            }

            studentActivityTable.innerHTML = filteredStudents.map(student => `
                <tr>
                    <td>
                        <div class="user-cell">
                            <div class="user-avatar-fallback">${student.name.substring(0,2).toUpperCase()}</div>
                            <div>
                                <span class="user-name">${student.name}</span>
                                <span class="user-subtext">${student.major}</span>
                            </div>
                        </div>
                    </td>
                    <td>
                        <span class="company-cell-name">${student.company}</span>
                        <span class="user-subtext">${student.position}</span>
                    </td>
                    <td>
                        <span class="status-badge ${student.statusClass}">${student.status}</span>
                    </td>
                    <td>
                        <div class="table-progress-container">
                            <div class="table-progress-bar" style="width: ${student.progress}%"></div>
                        </div>
                    </td>
                    <td>
                        <button class="btn btn-outline btn-xs" onclick="alert('Viewing comprehensive files for ${student.name}')">Details</button>
                    </td>
                </tr>
            `).join("");
        }

        // All Student Placement Records inside view-placements
        const placementsList = document.getElementById("faculty-placements-list");
        if (placementsList) {
            placementsList.innerHTML = this.data.studentActivities.map(s => `
                <div class="placement-row-card">
                    <div class="p-details">
                        <h4>${s.name}</h4>
                        <p class="p-sub">${s.major} &bull; Placed at ${s.company} (${s.position})</p>
                    </div>
                    <div class="p-metrics">
                        <div class="p-metric-item">
                            <span class="val">${s.progress}%</span>
                            <span class="lbl">Milestones</span>
                        </div>
                        <div class="p-metric-item">
                            <span class="val">Grade A</span>
                            <span class="lbl">Current Rating</span>
                        </div>
                    </div>
                    <span class="status-badge ${s.statusClass}">${s.status}</span>
                </div>
            `).join("");
        }

        // Faculty analytics chart
        this.renderFacultyAnalyticsChart();
    }

    renderFacultyAnalyticsChart() {
        const canvas = document.getElementById("faculty-analytics-canvas");
        if (!canvas) return;

        // If a chart instance already exists, destroy it to redraw
        if (window.facultyChartInstance) {
            window.facultyChartInstance.destroy();
        }

        if (typeof Chart !== 'undefined') {
            const ctx = canvas.getContext('2d');
            window.facultyChartInstance = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['Engineering', 'Business', 'Medical', 'Law', 'Arts', 'Science'],
                    datasets: [{
                        label: 'Placed Students',
                        data: [42, 38, 25, 14, 8, 15],
                        backgroundColor: '#4f46e5',
                        borderRadius: 6
                    }, {
                        label: 'Active Leads',
                        data: [28, 45, 12, 8, 15, 34],
                        backgroundColor: '#c084fc',
                        borderRadius: 6
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: { position: 'top' }
                    },
                    scales: {
                        y: { beginAtZero: true }
                    }
                }
            });
        }
    }

    // ==========================================
    // RENDER: EMPLOYER PORTAL
    // ==========================================
    renderEmployerView() {
        // Pending candidates reviewer list
        const candidatesList = document.getElementById("employer-applicants-list");
        if (candidatesList) {
            const pendingApps = this.data.applications.filter(a => a.status === "Pending");
            if (pendingApps.length === 0) {
                candidatesList.innerHTML = `
                    <div class="empty-state-card">
                        <p>No pending applications. If you recently posted a job, wait for students to submit resumes.</p>
                    </div>
                `;
            } else {
                candidatesList.innerHTML = pendingApps.map(app => `
                    <div class="applicant-card">
                        <div class="app-card-header">
                            <div>
                                <h3>${app.studentName}</h3>
                                <p class="app-sub">${app.studentMajor} &bull; Applied for ${app.title}</p>
                            </div>
                            <span class="app-date">${app.dateApplied}</span>
                        </div>
                        <div class="app-attachments">
                            <span class="attachment-file"><i data-lucide="file-text"></i> ${app.resumeName}</span>
                        </div>
                        <p class="app-pitch">"${app.coverLetter}"</p>
                        <div class="app-actions">
                            <button class="btn btn-primary btn-sm" onclick="appState.showApproveApplicantModal('${app.id}')">Schedule Interview</button>
                            <button class="btn btn-outline btn-sm" onclick="appState.rejectApplicant('${app.id}')">Reject</button>
                        </div>
                    </div>
                `).join("");
            }
        }

        // Active Intern list to review/approve logs
        const internLogsContainer = document.getElementById("employer-interns-logs");
        if (internLogsContainer) {
            // Logs for general review
            const studentLogs = this.data.logs.filter(l => l.studentId === "std_alex");
            internLogsContainer.innerHTML = studentLogs.map(log => {
                let badgeClass = "badge-onboarding";
                if (log.status === "Approved") badgeClass = "badge-active";
                if (log.status === "Action Needed") badgeClass = "badge-warning";
                
                return `
                    <div class="intern-log-row">
                        <div class="log-header">
                            <div>
                                <h4>${log.studentName} &bull; ${log.title}</h4>
                                <p class="log-hours-date">${log.hours} Hours &bull; Sub: ${log.date}</p>
                            </div>
                            <span class="status-badge ${badgeClass}">${log.status}</span>
                        </div>
                        <p class="log-text">"${log.content}"</p>
                        ${log.status === "Pending" ? `
                            <div class="log-review-options">
                                <button class="btn btn-primary btn-xs" onclick="appState.employerActionLog('${log.id}', 'Approved')">Verify Hours</button>
                                <button class="btn btn-outline btn-xs" onclick="appState.employerActionLog('${log.id}', 'Action Needed')">Request Revision</button>
                            </div>
                        ` : `
                            <p class="remarks-text">Supervisor Remarks: ${log.employerRemarks || 'No feedback left yet.'}</p>
                        `}
                    </div>
                `;
            }).join("");
        }

        // Render jobs posted by this employer
        const postedJobsList = document.getElementById("employer-posted-jobs");
        if (postedJobsList) {
            const novaJobs = this.data.jobs.filter(j => j.company === "Nova Dynamics");
            postedJobsList.innerHTML = novaJobs.map(job => `
                <div class="posted-job-row">
                    <div>
                        <h4>${job.title}</h4>
                        <p class="posted-job-meta">${job.type} &bull; ${job.duration} &bull; ${job.stipendDisplay}</p>
                    </div>
                    <div class="posted-job-stats">
                        <span class="stat-count">${this.data.applications.filter(a => a.jobId === job.id).length} Applicants</span>
                        <button class="btn btn-outline btn-xs" onclick="alert('Viewing dashboard for ${job.title}')">Analytics</button>
                    </div>
                </div>
            `).join("");
        }
    }

    // ==========================================
    // RENDER: ADMIN PORTAL
    // ==========================================
    renderAdminView() {
        // Users Table
        const adminUsersList = document.getElementById("admin-users-list");
        if (adminUsersList) {
            adminUsersList.innerHTML = this.data.users.map(u => `
                <tr>
                    <td>
                        <div class="user-cell">
                            <div class="user-avatar-fallback">${u.name.substring(0,2).toUpperCase()}</div>
                            <div>
                                <span class="user-name">${u.name}</span>
                                <span class="user-subtext">${u.email}</span>
                            </div>
                        </div>
                    </td>
                    <td><span class="admin-role-badge role-${u.role}">${u.role.toUpperCase()}</span></td>
                    <td>${u.major || u.department || u.industry || 'Global System'}</td>
                    <td>
                        <button class="btn btn-outline btn-xs" onclick="alert('Editing user permissions for ${u.name}')">Permissions</button>
                    </td>
                </tr>
            `).join("");
        }

        // Listings controller
        const adminJobsList = document.getElementById("admin-jobs-list");
        if (adminJobsList) {
            adminJobsList.innerHTML = this.data.jobs.map(j => `
                <div class="admin-job-row">
                    <div>
                        <h4>${j.title}</h4>
                        <p class="admin-job-meta">${j.company} &bull; ${j.location}</p>
                    </div>
                    <div class="admin-job-actions">
                        <button class="btn btn-outline btn-xs text-danger" onclick="appState.deleteJob('${j.id}')">Delete</button>
                    </div>
                </div>
            `).join("");
        }
    }

    deleteJob(jobId) {
        if (confirm("Are you sure you want to delete this internship posting?")) {
            this.data.jobs = this.data.jobs.filter(j => j.id !== jobId);
            this.saveData();
            this.renderAll();
        }
    }

    // Modal Actions
    showJobDetailsModal(jobId) {
        const job = this.data.jobs.find(j => j.id === jobId);
        if (!job) return;

        const hasApplied = this.data.applications.some(a => a.jobId === job.id && a.studentId === "std_alex");
        const modal = document.getElementById("job-details-modal");
        
        document.getElementById("modal-job-title").textContent = job.title;
        document.getElementById("modal-job-company").textContent = job.company;
        document.getElementById("modal-job-stipend").textContent = job.stipendDisplay;
        document.getElementById("modal-job-duration").textContent = job.duration;
        document.getElementById("modal-job-type").textContent = job.type;
        document.getElementById("modal-job-location").textContent = job.location;
        document.getElementById("modal-job-description").textContent = job.description;
        document.getElementById("modal-job-requirements").textContent = job.requirements;

        const applyForm = document.getElementById("modal-job-apply-form");
        if (hasApplied) {
            applyForm.innerHTML = `<div class="info-alert"><i data-lucide="info"></i> You have already applied for this placement. Status: Under review.</div>`;
        } else {
            applyForm.innerHTML = `
                <form id="submit-application-form">
                    <div class="form-group">
                        <label for="app-pitch-input">Cover Letter Pitch (Why are you a fit?)</label>
                        <textarea id="app-pitch-input" placeholder="Explain your experience and why you are interested..." required></textarea>
                    </div>
                    <div class="form-group">
                        <label>Resume Upload</label>
                        <div class="mock-file-upload">
                            <i data-lucide="upload-cloud"></i>
                            <span>alex_rivera_resume.pdf &bull; Ready</span>
                        </div>
                    </div>
                    <button type="submit" class="btn btn-primary w-full">Submit Application</button>
                </form>
            `;

            // Form Submit Listener
            document.getElementById("submit-application-form").addEventListener("submit", (e) => {
                e.preventDefault();
                const coverLetter = document.getElementById("app-pitch-input").value;
                this.applyToJob(job.id, { coverLetter, resumeName: "alex_rivera_resume.pdf" });
                this.closeModal("job-details-modal");
                alert(`Successfully applied to ${job.company} for the ${job.title} role!`);
            });
        }

        modal.classList.add("active");
        if (window.lucide) window.lucide.createIcons();
    }

    showApplicationModal(appId) {
        const app = this.data.applications.find(a => a.id === appId);
        if (!app) return;

        const modal = document.getElementById("general-info-modal");
        document.getElementById("general-modal-title").textContent = "Application Status Details";
        document.getElementById("general-modal-body").innerHTML = `
            <div class="app-detail-modal-content">
                <div class="detail-header">
                    <h3>${app.title}</h3>
                    <p class="company">${app.company}</p>
                </div>
                <div class="detail-row">
                    <strong>Status:</strong>
                    <span class="status-tag status-tag-interview">${app.status}</span>
                </div>
                <div class="detail-row">
                    <strong>Date Applied:</strong>
                    <span>${app.dateApplied}</span>
                </div>
                <div class="detail-row">
                    <strong>Uploaded File:</strong>
                    <span><i data-lucide="file-text"></i> ${app.resumeName}</span>
                </div>
                <div class="detail-section">
                    <strong>Your Pitch:</strong>
                    <p class="pitch-text">"${app.coverLetter}"</p>
                </div>
                <div class="detail-section remarks-bubble">
                    <strong>Feedback / Activity Log:</strong>
                    <p class="remarks-text">${app.feedback}</p>
                </div>
            </div>
        `;

        modal.classList.add("active");
        if (window.lucide) window.lucide.createIcons();
    }

    quickApproveLog(logId) {
        this.updateLogStatus(logId, "Approved", "Quick approved via dashboard overview panel.");
        alert("Log verified and hours added to student total.");
    }

    showReviewLogModal(logId) {
        const log = this.data.logs.find(l => l.id === logId);
        if (!log) return;

        const modal = document.getElementById("general-info-modal");
        document.getElementById("general-modal-title").textContent = "Review Student Log";
        document.getElementById("general-modal-body").innerHTML = `
            <div class="log-review-modal-content">
                <div class="log-modal-header">
                    <h3>${log.studentName} &bull; ${log.company}</h3>
                    <p class="subtext">${log.studentMajor} &bull; Placed Internship</p>
                </div>
                <div class="log-details-block">
                    <h4>${log.title}</h4>
                    <p class="hours-logged">Hours claimed: <strong>${log.hours} Hours</strong></p>
                    <p class="log-body">"${log.content}"</p>
                </div>
                <hr />
                <form id="faculty-log-review-form">
                    <div class="form-group">
                        <label for="advisor-remarks-input">Guidance Remarks / Feedback</label>
                        <textarea id="advisor-remarks-input" placeholder="Add advisory note or remarks to direct student's workflow..." required></textarea>
                    </div>
                    <div class="modal-buttons-group">
                        <button type="submit" class="btn btn-primary" id="btn-approve-log">Approve Log</button>
                        <button type="button" class="btn btn-outline text-warning" id="btn-reject-log">Needs Action</button>
                    </div>
                </form>
            </div>
        `;

        modal.classList.add("active");

        // Wire form submissions
        document.getElementById("faculty-log-review-form").addEventListener("submit", (e) => {
            e.preventDefault();
            const remarks = document.getElementById("advisor-remarks-input").value;
            this.updateLogStatus(log.id, "Approved", remarks);
            this.closeModal("general-info-modal");
            alert("Journal approved successfully.");
        });

        document.getElementById("btn-reject-log").addEventListener("click", () => {
            const remarks = document.getElementById("advisor-remarks-input").value || "Revision needed. Please specify accomplishments in greater detail.";
            this.updateLogStatus(log.id, "Action Needed", remarks);
            this.closeModal("general-info-modal");
            alert("Requested log revision.");
        });
    }

    showApproveApplicantModal(appId) {
        const app = this.data.applications.find(a => a.id === appId);
        if (!app) return;

        const modal = document.getElementById("general-info-modal");
        document.getElementById("general-modal-title").textContent = "Schedule Interview & Update Status";
        document.getElementById("general-modal-body").innerHTML = `
            <div class="applicant-approval-form">
                <h3>Select Date & Room</h3>
                <form id="employer-interview-form">
                    <div class="form-row">
                        <div class="form-group">
                            <label>Date</label>
                            <input type="date" required value="2026-07-15" />
                        </div>
                        <div class="form-group">
                            <label>Time</label>
                            <input type="time" required value="10:00" />
                        </div>
                    </div>
                    <div class="form-group">
                        <label for="interview-remarks">Interview Notes / Instructions</label>
                        <textarea id="interview-remarks" placeholder="Provide zoom links, requirements, or diagnostic test details..." required>Interview booked: Oct 15, 10:00 AM via Zoom.</textarea>
                    </div>
                    <button type="submit" class="btn btn-primary w-full">Book Interview</button>
                </form>
            </div>
        `;

        modal.classList.add("active");

        document.getElementById("employer-interview-form").addEventListener("submit", (e) => {
            e.preventDefault();
            const remarks = document.getElementById("interview-remarks").value;
            this.updateApplicationStatus(app.id, "Interview Scheduled", remarks);
            this.closeModal("general-info-modal");
            alert("Interview successfully booked. Student has been notified.");
        });
    }

    rejectApplicant(appId) {
        if (confirm("Are you sure you want to reject this applicant?")) {
            this.updateApplicationStatus(appId, "Rejected", "Thank you for your interest. We went forward with other applicants.");
            alert("Applicant status updated.");
        }
    }

    employerActionLog(logId, status) {
        const remarks = prompt(`Enter supervisor remarks for this log entry:`, status === "Approved" ? "Hours confirmed by supervisor." : "Please revise work content detailed in log.");
        if (remarks !== null) {
            this.updateLogStatus(logId, status, remarks);
            alert(`Log entry updated to ${status}.`);
        }
    }

    closeModal(modalId) {
        document.getElementById(modalId).classList.remove("active");
    }
}

// Instantiate state on global window scope
window.addEventListener("DOMContentLoaded", () => {
    window.appState = new AppState();
    
    // Attach Global Portal Handlers
    document.querySelectorAll(".sidebar-menu-item").forEach(item => {
        item.addEventListener("click", () => {
            const view = item.getAttribute("data-view");
            appState.setView(view);
        });
    });

    // Close Modals
    document.querySelectorAll(".close-modal").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const modal = e.target.closest(".modal-overlay");
            if (modal) modal.classList.remove("active");
        });
    });

    // Initial Render Call
    appState.renderAll();
});
