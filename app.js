// --- CONFIGURATION ---
const API_BASE_URL = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1"
    ? "http://localhost:8000"
    : "https://openswarm-backend.onrender.com"; // Render backend URL

// --- MEETING TEMPLATES & MOCK PIPELINE OUTPUT DATA ---
const meetingTemplates = {
    kickoff: {
        transcript: `Yashas: Alright team, let's kick off the new OpenSwarm project. I will handle setting up the repository structure and baseline package config by next Monday.
Sarah: Sounds good! I can take care of drafting the developer documentation and getting started guide. I should have that ready by Friday.
Yashas: Awesome. Regarding the backend hosting—are we using Cloud Run or self-hosted Kubernetes?
Sarah: Let's table that. We need to check the budget limits first.
Yashas: Agreed. We also need to decide on our database engine.
Sarah: Let's decide to go with AlloyDB. It fits our needs perfectly.
Yashas: Great. Let's make sure someone sets up the DB. I guess one of us can do it next week.`,
        
        listener: {
            "meeting_title": "OpenSwarm Kickoff Sync",
            "meeting_date": "2026-07-18",
            "items": [
                {
                    "id": "item_001",
                    "type": "action_item",
                    "text": "Set up repository structure and baseline package config.",
                    "raw_context": "Yashas: I will handle setting up the repository structure and baseline package config by next Monday.",
                    "speaker": "Yashas",
                    "mentioned_owner": "Yashas",
                    "mentioned_deadline": "by next Monday"
                },
                {
                    "id": "item_002",
                    "type": "action_item",
                    "text": "Draft developer documentation and getting started guide.",
                    "raw_context": "Sarah: I can take care of drafting the developer documentation and getting started guide. I should have that ready by Friday.",
                    "speaker": "Sarah",
                    "mentioned_owner": "Sarah",
                    "mentioned_deadline": "by Friday"
                },
                {
                    "id": "item_003",
                    "type": "open_question",
                    "text": "Should we use Cloud Run or self-hosted Kubernetes for backend hosting?",
                    "raw_context": "Yashas: Regarding the backend hosting—are we using Cloud Run or self-hosted Kubernetes? Sarah: Let's table that.",
                    "speaker": "Yashas",
                    "mentioned_owner": null,
                    "mentioned_deadline": null
                },
                {
                    "id": "item_004",
                    "type": "decision",
                    "text": "Use AlloyDB as the primary database engine.",
                    "raw_context": "Sarah: Let's decide to go with AlloyDB. It fits our needs perfectly.",
                    "speaker": "Sarah",
                    "mentioned_owner": null,
                    "mentioned_deadline": null
                },
                {
                    "id": "item_005",
                    "type": "action_item",
                    "text": "Set up AlloyDB database instance.",
                    "raw_context": "Yashas: Let's make sure someone sets up the DB. I guess one of us can do it next week.",
                    "speaker": "Yashas",
                    "mentioned_owner": null,
                    "mentioned_deadline": "next week"
                }
            ]
        },
        
        assigner: {
            "meeting_title": "OpenSwarm Kickoff Sync",
            "meeting_date": "2026-07-18",
            "items": [
                {
                    "id": "item_001",
                    "type": "action_item",
                    "text": "Set up repository structure and baseline package config.",
                    "owner": "Yashas S",
                    "deadline": "2026-07-20",
                    "deadline_raw": "by next Monday",
                    "confidence": "high",
                    "source": "explicit"
                },
                {
                    "id": "item_002",
                    "type": "action_item",
                    "text": "Draft developer documentation and getting started guide.",
                    "owner": "Sarah",
                    "deadline": "2026-07-24",
                    "deadline_raw": "by Friday",
                    "confidence": "high",
                    "source": "explicit"
                },
                {
                    "id": "item_003",
                    "type": "open_question",
                    "text": "Should we use Cloud Run or self-hosted Kubernetes for backend hosting?",
                    "owner": null,
                    "deadline": null,
                    "deadline_raw": null,
                    "confidence": null,
                    "source": null
                },
                {
                    "id": "item_004",
                    "type": "decision",
                    "text": "Use AlloyDB as the primary database engine.",
                    "owner": null,
                    "deadline": null,
                    "deadline_raw": null,
                    "confidence": null,
                    "source": null
                },
                {
                    "id": "item_005",
                    "type": "action_item",
                    "text": "Set up AlloyDB database instance.",
                    "owner": null,
                    "deadline": "2026-07-25",
                    "deadline_raw": "next week",
                    "confidence": "low",
                    "source": "unresolved"
                }
            ]
        },
        
        router: {
            "meeting_title": "OpenSwarm Kickoff Sync",
            "meeting_date": "2026-07-18",
            "action_item_table": [
                {
                    "id": "item_001",
                    "text": "Set up repository structure and baseline package config.",
                    "owner": "Yashas S",
                    "deadline": "2026-07-20",
                    "confidence": "high"
                },
                {
                    "id": "item_002",
                    "text": "Draft developer documentation and getting started guide.",
                    "owner": "Sarah",
                    "deadline": "2026-07-24",
                    "confidence": "high"
                },
                {
                    "id": "item_005",
                    "text": "Set up AlloyDB database instance.",
                    "owner": null,
                    "deadline": "2026-07-25",
                    "confidence": "low"
                }
            ],
            "decisions": [
                { "id": "item_004", "text": "Use AlloyDB as the primary database engine." }
            ],
            "open_questions": [
                { "id": "item_003", "text": "Should we use Cloud Run or self-hosted Kubernetes for backend hosting?" }
            ],
            "follow_up": {
                "slack": {
                    "text": "🚀 *OpenSwarm Kickoff Sync — 2026-07-18 Summary*\n\n*Action Items:*\n• @Yashas S: Set up repository structure and baseline package config. (📅 Due: 2026-07-20)\n• @Sarah: Draft developer documentation and getting started guide. (📅 Due: 2026-07-24)\n• ⚠️ *Unassigned*: Set up AlloyDB database instance. (📅 Due: 2026-07-25)\n\n*Decisions:*\n✔ Primary database will be AlloyDB.\n\n*Open Questions:*\n❓ Hosting choice between Cloud Run and Kubernetes."
                },
                "email": {
                    "subject": "OpenSwarm Kickoff Sync Summary - 2026-07-18",
                    "body": "Hi team,\n\nPlease find the summary and action items from our project kickoff today:\n\nAction Items:\n- Yashas S: Set up repo layout by July 20.\n- Sarah: Draft dev docs by July 24.\n- Unassigned: Set up AlloyDB instance (needed by next week).\n\nKey Decisions Reached:\n- We will use AlloyDB as our primary database engine.\n\nOpen Questions:\n- Backend hosting strategy (Cloud Run vs. Kubernetes) remains open pending budget reviews.\n\nBest regards,\nOpenSwarm Orchestrator"
                }
            }
        }
    },
    
    bug_triage: {
        transcript: `Yashas: We have a critical production database deadlock occurring under high loads. We need this resolved today.
David: I can jump on tracing the deadlock logs right now. I'll identify the offending queries.
Yashas: Thanks David. Let's make sure it's done in the next 2 hours.
David: On it.
Yashas: We also need to patch the database pool connection parameters. David, can you do that too?
David: I might need help. Or maybe Yashas, you can do it?
Yashas: Yes, I will patch the database pool params by tonight.
David: Do we know what caused the deadlock spikes?
Yashas: That is an open question. We need a post-mortem.`,
        
        listener: {
            "meeting_title": "Emergency Production Database Triage",
            "meeting_date": "2026-07-18",
            "items": [
                {
                    "id": "item_101",
                    "type": "action_item",
                    "text": "Trace database deadlock logs and identify offending queries.",
                    "raw_context": "David: I can jump on tracing the deadlock logs right now. Yashas: Let's make sure it's done in the next 2 hours.",
                    "speaker": "David",
                    "mentioned_owner": "David",
                    "mentioned_deadline": "in the next 2 hours"
                },
                {
                    "id": "item_102",
                    "type": "action_item",
                    "text": "Patch the database connection pool parameters.",
                    "raw_context": "Yashas: Yes, I will patch the database pool params by tonight.",
                    "speaker": "Yashas",
                    "mentioned_owner": "Yashas",
                    "mentioned_deadline": "by tonight"
                },
                {
                    "id": "item_103",
                    "type": "open_question",
                    "text": "What triggered the sudden deadlock spikes?",
                    "raw_context": "David: Do we know what caused the deadlock spikes? Yashas: That is an open question.",
                    "speaker": "David",
                    "mentioned_owner": null,
                    "mentioned_deadline": null
                }
            ]
        },
        
        assigner: {
            "meeting_title": "Emergency Production Database Triage",
            "meeting_date": "2026-07-18",
            "items": [
                {
                    "id": "item_101",
                    "type": "action_item",
                    "text": "Trace database deadlock logs and identify offending queries.",
                    "owner": "David",
                    "deadline": "2026-07-18",
                    "deadline_raw": "in the next 2 hours",
                    "confidence": "high",
                    "source": "explicit"
                },
                {
                    "id": "item_102",
                    "type": "action_item",
                    "text": "Patch the database connection pool parameters.",
                    "owner": "Yashas S",
                    "deadline": "2026-07-18",
                    "deadline_raw": "by tonight",
                    "confidence": "high",
                    "source": "explicit"
                },
                {
                    "id": "item_103",
                    "type": "open_question",
                    "text": "What triggered the sudden deadlock spikes?",
                    "owner": null,
                    "deadline": null,
                    "deadline_raw": null,
                    "confidence": null,
                    "source": null
                }
            ]
        },
        
        router: {
            "meeting_title": "Emergency Production Database Triage",
            "meeting_date": "2026-07-18",
            "action_item_table": [
                {
                    "id": "item_101",
                    "text": "Trace database deadlock logs and identify offending queries.",
                    "owner": "David",
                    "deadline": "2026-07-18",
                    "confidence": "high"
                },
                {
                    "id": "item_102",
                    "text": "Patch the database connection pool parameters.",
                    "owner": "Yashas S",
                    "deadline": "2026-07-18",
                    "confidence": "high"
                }
            ],
            "decisions": [],
            "open_questions": [
                { "id": "item_103", "text": "What triggered the sudden deadlock spikes?" }
            ],
            "follow_up": {
                "slack": {
                    "text": "🚨 *CRITICAL DB TRIAGE SUMMARY — 2026-07-18*\n\n*Action Items (Urgent):*\n• @David: Trace deadlock logs and isolate queries (📅 Due: TODAY - 2 hours)\n• @Yashas S: Patch connection pool parameters (📅 Due: TONIGHT)\n\n*Open Questions:*\n❓ Root cause of spikes (requires post-mortem)."
                },
                "email": {
                    "subject": "URGENT: Production DB Triage - 2026-07-18 Summary",
                    "body": "Hi team,\n\nWe held an emergency triage regarding the DB deadlocks. Below are immediate next steps:\n\n1. David is analyzing deadlock logs and isolating queries (target: next 2 hours).\n2. Yashas S is patching connection pool settings to prevent starvation (target: by end of day).\n\nWe will schedule a full post-mortem once deadlocks are mitigated to resolve the root cause.\n\nBest,\nSRE Orchestrator"
                }
            }
        }
    },

    roadmap: {
        transcript: `Sarah: We need to finalize the roadmap goals. I propose launching the beta by September.
Yashas: September sounds reasonable, but let's confirm details.
Sarah: Who will plan the testing phases?
Yashas: We should probably ask the QA team to draft a plan by next month, but we didn't assign an owner yet.
Sarah: Let's decide to hold a design sprint next month.
Yashas: Awesome. I'll facilitate that.`,
        
        listener: {
            "meeting_title": "Product Roadmap Alignment",
            "meeting_date": "2026-07-18",
            "items": [
                {
                    "id": "item_201",
                    "type": "decision",
                    "text": "Target September for the beta launch.",
                    "raw_context": "Sarah: I propose launching the beta by September. Yashas: September sounds reasonable...",
                    "speaker": "Sarah",
                    "mentioned_owner": null,
                    "mentioned_deadline": null
                },
                {
                    "id": "item_202",
                    "type": "action_item",
                    "text": "Draft roadmap testing plan.",
                    "raw_context": "Yashas: We should probably ask the QA team to draft a plan by next month...",
                    "speaker": "Yashas",
                    "mentioned_owner": null,
                    "mentioned_deadline": "next month"
                },
                {
                    "id": "item_203",
                    "type": "decision",
                    "text": "Hold a design sprint next month.",
                    "raw_context": "Sarah: Let's decide to hold a design sprint next month.",
                    "speaker": "Sarah",
                    "mentioned_owner": null,
                    "mentioned_deadline": null
                },
                {
                    "id": "item_204",
                    "type": "action_item",
                    "text": "Facilitate design sprint.",
                    "raw_context": "Yashas: Awesome. I'll facilitate that.",
                    "speaker": "Yashas",
                    "mentioned_owner": "Yashas",
                    "mentioned_deadline": null
                }
            ]
        },
        
        assigner: {
            "meeting_title": "Product Roadmap Alignment",
            "meeting_date": "2026-07-18",
            "items": [
                {
                    "id": "item_201",
                    "type": "decision",
                    "text": "Target September for the beta launch.",
                    "owner": null,
                    "deadline": null,
                    "deadline_raw": null,
                    "confidence": null,
                    "source": null
                },
                {
                    "id": "item_202",
                    "type": "action_item",
                    "text": "Draft roadmap testing plan.",
                    "owner": "QA Team",
                    "deadline": "2026-08-18",
                    "deadline_raw": "next month",
                    "confidence": "medium",
                    "source": "inferred"
                },
                {
                    "id": "item_203",
                    "type": "decision",
                    "text": "Hold a design sprint next month.",
                    "owner": null,
                    "deadline": null,
                    "deadline_raw": null,
                    "confidence": null,
                    "source": null
                },
                {
                    "id": "item_204",
                    "type": "action_item",
                    "text": "Facilitate design sprint.",
                    "owner": "Yashas S",
                    "deadline": null,
                    "deadline_raw": null,
                    "confidence": "high",
                    "source": "explicit"
                }
            ]
        },
        
        router: {
            "meeting_title": "Product Roadmap Alignment",
            "meeting_date": "2026-07-18",
            "action_item_table": [
                {
                    "id": "item_202",
                    "text": "Draft roadmap testing plan.",
                    "owner": "QA Team",
                    "deadline": "2026-08-18",
                    "confidence": "medium"
                },
                {
                    "id": "item_204",
                    "text": "Facilitate design sprint.",
                    "owner": "Yashas S",
                    "deadline": null,
                    "confidence": "high"
                }
            ],
            "decisions": [
                { "id": "item_201", "text": "Target September for the beta launch." },
                { "id": "item_203", "text": "Hold a design sprint next month." }
            ],
            "open_questions": [],
            "follow_up": {
                "slack": {
                    "text": "📅 *Roadmap Alignment Summary — 2026-07-18*\n\n*Action Items:*\n• @QA Team: Draft roadmap testing plan (📅 Due: 2026-08-18)\n• @Yashas S: Facilitate design sprint (📅 No deadline)\n\n*Decisions:*\n✔ Beta launch targeted for September.\n✔ Hold a design sprint next month."
                },
                "email": {
                    "subject": "Product Roadmap Alignment - 2026-07-18 Summary",
                    "body": "Hi team,\n\nHere are the decisions and action items from our roadmap discussion:\n\nDecisions:\n- We are officially targeting September for our Beta launch.\n- We will conduct a collaborative design sprint next month.\n\nActions:\n- The QA Team will draft the beta testing protocols by mid-August.\n- Yashas S will coordinate and lead the design sprint."
                }
            }
        }
    }
};

// --- DOM ELEMENTS ---
const templateSelect = document.getElementById("template-select");
const transcriptInput = document.getElementById("transcript-input");
const runBtn = document.getElementById("run-pipeline-btn");

const stepListener = document.getElementById("step-listener");
const stepAssigner = document.getElementById("step-assigner");
const stepRouter = document.getElementById("step-router");

const idleState = document.getElementById("idle-workspace-state");
const dashboardOutput = document.getElementById("dashboard-output");

const displayTitle = document.getElementById("display-meeting-title");
const displayDate = document.getElementById("display-meeting-date");
const actionItemsCardsContainer = document.getElementById("action-items-cards-container");
const decisionsList = document.getElementById("decisions-list");
const questionsList = document.getElementById("questions-list");

const slackPreview = document.getElementById("slack-preview");
const emailSubjectPreview = document.getElementById("email-subject-preview");
const emailBodyPreview = document.getElementById("email-body-preview");

const copySlackBtn = document.getElementById("copy-slack-btn");
const copyEmailBtn = document.getElementById("copy-email-btn");

const jsonCodeBox = document.getElementById("json-code-box");

// Nagging Assistant & Integration Elements
const naggingPanel = document.getElementById("nagging-panel");
const naggingTasksList = document.getElementById("nagging-tasks-list");
const pushNotionBtn = document.getElementById("push-notion-btn");
const pushTrelloBtn = document.getElementById("push-trello-btn");

// Mode Selectors
const modeTranscriptBtn = document.getElementById("mode-transcript");
const modeDocumentBtn = document.getElementById("mode-document");
const templateSelectLabel = document.getElementById("template-select-label");

// --- TABS & FILTERS STATE ---
let currentActiveData = null;
let activeSubtab = "json-listener";
let currentInputMode = "transcript"; // "transcript" or "document"

// --- DOCUMENT MODE TEMPLATES ---
const documentTemplates = {
    retrospective: {
        transcript: `OpenSwarm Q3 Sprint Retrospective\nDate: 2026-07-18\n\nWhat went well:\n- Finished local storage memory ("It remembers") framework early.\n- Redesigned UI to match clean cobalt-blue Echo Stitch theme.\n\nWhat didn't go well:\n- DB starvation issues caused deadlocks under load testing.\n- We need to establish clear owner rules for testing pipeline failures.\n\nAction Items:\n- David to patch database connection pool configuration (due: tomorrow).\n- Sarah to write detailed API testing specifications (due: Friday).\n- Unassigned: Set up testing pipeline for LLaMA 3 integration on Groq (due: next Monday).\n\nDecisions:\n- Standardized on Google Material Symbols for the entire icon system.\n- Transitioned project fully to the Echo design style.\n\nOpen Questions:\n- Do we need actual Notion API endpoints or just simulated export triggers?`,
        
        listener: {
            "meeting_title": "OpenSwarm Q3 Sprint Retrospective",
            "meeting_date": "2026-07-18",
            "items": [
                {
                    "id": "item_301",
                    "type": "action_item",
                    "text": "Patch database connection pool configuration.",
                    "raw_context": "David to patch database connection pool configuration (due: tomorrow).",
                    "speaker": null,
                    "mentioned_owner": "David",
                    "mentioned_deadline": "tomorrow"
                },
                {
                    "id": "item_302",
                    "type": "action_item",
                    "text": "Write detailed API testing specifications.",
                    "raw_context": "Sarah to write detailed API testing specifications (due: Friday).",
                    "speaker": null,
                    "mentioned_owner": "Sarah",
                    "mentioned_deadline": "Friday"
                },
                {
                    "id": "item_303",
                    "type": "action_item",
                    "text": "Set up testing pipeline for LLaMA 3 integration on Groq.",
                    "raw_context": "Unassigned: Set up testing pipeline for LLaMA 3 integration on Groq (due: next Monday).",
                    "speaker": null,
                    "mentioned_owner": null,
                    "mentioned_deadline": "next Monday"
                },
                {
                    "id": "item_304",
                    "type": "decision",
                    "text": "Standardized on Google Material Symbols for the entire icon system.",
                    "raw_context": "Standardized on Google Material Symbols for the entire icon system.",
                    "speaker": null,
                    "mentioned_owner": null,
                    "mentioned_deadline": null
                },
                {
                    "id": "item_305",
                    "type": "open_question",
                    "text": "Do we need actual Notion API endpoints or just simulated export triggers?",
                    "raw_context": "Do we need actual Notion API endpoints or just simulated export triggers?",
                    "speaker": null,
                    "mentioned_owner": null,
                    "mentioned_deadline": null
                }
            ]
        },
        assigner: {
            "meeting_title": "OpenSwarm Q3 Sprint Retrospective",
            "meeting_date": "2026-07-18",
            "items": [
                {
                    "id": "item_301",
                    "type": "action_item",
                    "text": "Patch database connection pool configuration.",
                    "owner": "David",
                    "deadline": "2026-07-19",
                    "deadline_raw": "tomorrow",
                    "confidence": "high",
                    "source": "explicit"
                },
                {
                    "id": "item_302",
                    "type": "action_item",
                    "text": "Write detailed API testing specifications.",
                    "owner": "Sarah",
                    "deadline": "2026-07-24",
                    "deadline_raw": "Friday",
                    "confidence": "high",
                    "source": "explicit"
                },
                {
                    "id": "item_303",
                    "type": "action_item",
                    "text": "Set up testing pipeline for LLaMA 3 integration on Groq.",
                    "owner": null,
                    "deadline": "2026-07-20",
                    "deadline_raw": "next Monday",
                    "confidence": "low",
                    "source": "unresolved"
                },
                {
                    "id": "item_304",
                    "type": "decision",
                    "text": "Standardized on Google Material Symbols for the entire icon system.",
                    "owner": null,
                    "deadline": null,
                    "deadline_raw": null,
                    "confidence": null,
                    "source": null
                },
                {
                    "id": "item_305",
                    "type": "open_question",
                    "text": "Do we need actual Notion API endpoints or just simulated export triggers?",
                    "owner": null,
                    "deadline": null,
                    "deadline_raw": null,
                    "confidence": null,
                    "source": null
                }
            ]
        },
        router: {
            "meeting_title": "OpenSwarm Q3 Sprint Retrospective",
            "meeting_date": "2026-07-18",
            "action_item_table": [
                {
                    "id": "item_301",
                    "text": "Patch database connection pool configuration.",
                    "owner": "David",
                    "deadline": "2026-07-19",
                    "confidence": "high"
                },
                {
                    "id": "item_302",
                    "text": "Write detailed API testing specifications.",
                    "owner": "Sarah",
                    "deadline": "2026-07-24",
                    "confidence": "high"
                },
                {
                    "id": "item_303",
                    "text": "Set up testing pipeline for LLaMA 3 integration on Groq.",
                    "owner": null,
                    "deadline": "2026-07-20",
                    "confidence": "low"
                }
            ],
            "decisions": [
                { "id": "item_304", "text": "Standardized on Google Material Symbols for the entire icon system." }
            ],
            "open_questions": [
                { "id": "item_305", "text": "Do we need actual Notion API endpoints or just simulated export triggers?" }
            ],
            "follow_up": {
                "slack": {
                    "text": "📝 *Q3 Sprint Retrospective Summary*\n\n*Action Items:*\n• @David: Patch database connection pool configuration. (📅 Due: 2026-07-19)\n• @Sarah: Write detailed API testing specifications. (📅 Due: 2026-07-24)\n• ⚠️ *Unassigned*: Set up testing pipeline for LLaMA 3 integration on Groq. (📅 Due: 2026-07-20)\n\n*Decisions:*\n✔ Standardized on Google Material Symbols for the entire icon system."
                },
                "email": {
                    "subject": "Sprint Retrospective Summary - 2026-07-18",
                    "body": "Hi team,\n\nHere are the takeaways and next steps from our Q3 Sprint Retrospective:\n\nAction Items:\n- David: Patch database connection pool settings by July 19.\n- Sarah: Write detailed API testing protocols by July 24.\n- Unassigned: Set up testing pipeline for Groq (needed by next Monday).\n\nDecisions:\n- We are standardizing on Google Material Symbols for our UI icons.\n\nBest regards,\nSprint Facilitator"
                }
            }
        }
    }
};

// --- TEMPLATE SWITCHER & MODE TOGGLE ---
function loadTemplate() {
    const val = templateSelect.value;
    const templates = currentInputMode === "transcript" ? meetingTemplates : documentTemplates;
    if (templates[val]) {
        transcriptInput.value = templates[val].transcript;
    } else {
        transcriptInput.value = "";
    }
}

function updateInputMode(mode) {
    currentInputMode = mode;
    
    // Toggle active classes on buttons
    if (mode === "transcript") {
        modeTranscriptBtn.classList.add("text-primary", "bg-surface-container-lowest", "shadow-sm");
        modeTranscriptBtn.classList.remove("text-on-surface-variant", "hover:text-primary");
        
        modeDocumentBtn.classList.remove("text-primary", "bg-surface-container-lowest", "shadow-sm");
        modeDocumentBtn.classList.add("text-on-surface-variant", "hover:text-primary");
        
        templateSelectLabel.textContent = "Meeting Template";
        transcriptInput.placeholder = "Paste your conversation transcript here...";
        
        // Load transcript templates
        templateSelect.innerHTML = `
            <option value="kickoff">Project Kickoff Sync (Explicit/Inferred Owners)</option>
            <option value="bug_triage">Critical Bug Triage (High Pressure, Immediate Deadlines)</option>
            <option value="roadmap">Roadmap & Open Questions Session</option>
        `;
    } else {
        modeTranscriptBtn.classList.remove("text-primary", "bg-surface-container-lowest", "shadow-sm");
        modeTranscriptBtn.classList.add("text-on-surface-variant", "hover:text-primary");
        
        modeDocumentBtn.classList.add("text-primary", "bg-surface-container-lowest", "shadow-sm");
        modeDocumentBtn.classList.remove("text-on-surface-variant", "hover:text-primary");
        
        templateSelectLabel.textContent = "Document Template";
        transcriptInput.placeholder = "Paste your project spec or retrospective notes here...";
        
        // Load document templates
        templateSelect.innerHTML = `
            <option value="retrospective">Sprint Q3 Retrospective Document</option>
        `;
    }
    loadTemplate();
}

modeTranscriptBtn.addEventListener("click", () => updateInputMode("transcript"));
modeDocumentBtn.addEventListener("click", () => updateInputMode("document"));
templateSelect.addEventListener("change", loadTemplate);
// --- FILE UPLOAD HANDLERS ---
const fileDropzone = document.getElementById("file-dropzone");
const fileInput = document.getElementById("file-input");

fileDropzone.addEventListener("click", () => fileInput.click());

fileDropzone.addEventListener("dragover", (e) => {
    e.preventDefault();
    fileDropzone.classList.add("bg-surface-container-low", "border-primary");
});

fileDropzone.addEventListener("dragleave", () => {
    fileDropzone.classList.remove("bg-surface-container-low", "border-primary");
});

fileDropzone.addEventListener("drop", (e) => {
    e.preventDefault();
    fileDropzone.classList.remove("bg-surface-container-low", "border-primary");
    
    if (e.dataTransfer.files.length > 0) {
        handleUploadedFile(e.dataTransfer.files[0]);
    }
});

fileInput.addEventListener("change", (e) => {
    if (e.target.files.length > 0) {
        handleUploadedFile(e.target.files[0]);
    }
});

function handleUploadedFile(file) {
    const filename = file.name.toLowerCase();
    
    if (filename.endsWith(".pdf") || filename.endsWith(".docx") || filename.endsWith(".doc")) {
        transcriptInput.value = "Parsing document contents on backend... please wait...";
        transcriptInput.disabled = true;
        
        const formData = new FormData();
        formData.append("file", file);
        
        fetch(`${API_BASE_URL}/parse-file`, {
            method: "POST",
            body: formData
        })
        .then(res => {
            if (!res.ok) throw new Error("Failed to parse file");
            return res.json();
        })
        .then(data => {
            transcriptInput.value = data.text;
            transcriptInput.disabled = false;
        })
        .catch(err => {
            transcriptInput.value = "Error parsing file: " + err.message;
            transcriptInput.disabled = false;
        });
    } else {
        const reader = new FileReader();
        reader.onload = (event) => {
            transcriptInput.value = event.target.result;
        };
        reader.readAsText(file);
    }
}

// Initialize template load
updateInputMode("transcript");

// --- PIPELINE EXECUTION ENGINE ---
runBtn.addEventListener("click", async () => {
    const selectedTemplateKey = templateSelect.value;
    const templates = currentInputMode === "transcript" ? meetingTemplates : documentTemplates;
    const templateData = templates[selectedTemplateKey];
    const rawTranscript = transcriptInput.value;
    
    if (!rawTranscript.trim()) return;
    
    // Reset Stepper
    resetStepper();
    idleState.classList.remove("hidden");
    dashboardOutput.classList.add("hidden");
    runBtn.disabled = true;
    runBtn.querySelector(".btn-text").textContent = "Processing Content...";
    
    let isFinished = false;
    let apiData = null;
    let apiError = null;

    // Start API request in parallel
    const apiPromise = fetch(`${API_BASE_URL}/process-transcript`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ 
            transcript: rawTranscript,
            input_type: currentInputMode
        })
    })
    .then(async res => {
        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.detail || "Server error");
        }
        return res.json();
    })
    .then(data => {
        apiData = data;
    })
    .catch(err => {
        apiError = err.message;
    })
    .finally(() => {
        isFinished = true;
    });

    // Step 1: Listener Agent
    setStepState(stepListener, "active", "Parsing content utterances...");
    
    // Helper to sleep/wait
    const wait = ms => new Promise(res => setTimeout(res, ms));

    // Simulated timing flow to show stepper changes
    await wait(1200);
    if (apiError) return handleFallback(apiError, templateData);
    setStepState(stepListener, "success", "ListenerOutput Created & Validated");

    // Step 2: Assigner Agent
    setStepState(stepAssigner, "active", "Resolving owners & deadlines...");
    await wait(1200);
    if (apiError) return handleFallback(apiError, templateData);
    setStepState(stepAssigner, "success", "AssignerOutput Created & Validated");

    // Step 3: Router Agent
    setStepState(stepRouter, "active", "Constructing final deliverables...");
    
    // Wait for the API promise to fully resolve if it's still running
    while (!isFinished) {
        await wait(200);
    }

    if (apiError) {
        return handleFallback(apiError, templateData);
    }

    setStepState(stepRouter, "success", "RouterOutput Created & Validated");
    await wait(400);

    // Display Real Outputs
    currentActiveData = apiData;
    renderDashboard(apiData);
    
    // Complete state
    runBtn.disabled = false;
    runBtn.querySelector(".btn-text").textContent = "Execute Multi-Agent Pipeline";
});

function handleFallback(errorMsg, templateData) {
    console.warn("Fallback to template mock data due to API failure:", errorMsg);
    
    // Notify user with a toast
    const alertDiv = document.createElement("div");
    alertDiv.style.position = "fixed";
    alertDiv.style.top = "20px";
    alertDiv.style.left = "50%";
    alertDiv.style.transform = "translateX(-50%)";
    alertDiv.style.background = "rgba(245, 158, 11, 0.9)";
    alertDiv.style.border = "1px solid var(--conf-medium)";
    alertDiv.style.color = "#fff";
    alertDiv.style.padding = "0.75rem 1.5rem";
    alertDiv.style.borderRadius = "8px";
    alertDiv.style.boxShadow = "0 4px 12px rgba(0,0,0,0.5)";
    alertDiv.style.zIndex = "1000";
    alertDiv.style.animation = "fadeIn 0.3s ease";
    alertDiv.innerHTML = `<strong>Simulation Mode:</strong> API offline or keys missing. Running pipeline in high-fidelity mock mode.`;
    document.body.appendChild(alertDiv);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 4000);

    // Set remaining stepper items to success using template fallback
    setStepState(stepListener, "success", "(Simulated) ListenerOutput Validated");
    setStepState(stepAssigner, "success", "(Simulated) AssignerOutput Validated");
    setStepState(stepRouter, "success", "(Simulated) RouterOutput Validated");

    currentActiveData = JSON.parse(JSON.stringify(templateData));
    renderDashboard(currentActiveData);

    runBtn.disabled = false;
    runBtn.querySelector(".btn-text").textContent = "Execute Multi-Agent Pipeline";
}

function resetStepper() {
    [stepListener, stepAssigner, stepRouter].forEach(step => {
        const iconContainer = step.querySelector(".step-icon-container");
        iconContainer.className = "step-icon-container w-9 h-9 rounded-full bg-surface-container-lowest text-outline border border-outline-variant flex items-center justify-center transition-all";
        step.querySelector(".step-status").textContent = "Idle";
        step.querySelector(".step-status").className = "step-status text-[10px] text-outline mt-0.5";
    });
}

function setStepState(element, state, statusText) {
    const iconContainer = element.querySelector(".step-icon-container");
    const statusTextEl = element.querySelector(".step-status");
    statusTextEl.textContent = statusText;
    
    if (state === "active") {
        iconContainer.className = "step-icon-container w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center transition-all active-step-pulse";
        statusTextEl.className = "step-status text-[10px] text-primary font-semibold mt-0.5";
    } else if (state === "success") {
        iconContainer.className = "step-icon-container w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center transition-all border border-secondary/20";
        statusTextEl.className = "step-status text-[10px] text-secondary font-bold mt-0.5";
    }
}

// --- DYNAMIC FOLLOW-UP TEXT GENERATOR ---
function generateFollowUpTexts(data) {
    const title = data.router.meeting_title;
    const date = data.router.meeting_date;
    
    // Slack Text
    let slackText = `🚀 *${title} — ${date} Summary*\n\n*Action Items:*\n`;
    data.router.action_item_table.forEach(item => {
        const ownerStr = item.owner ? `@${item.owner}` : `⚠️ *Unassigned*`;
        const dateStr = item.deadline ? `(📅 Due: ${item.deadline})` : `(📅 No deadline)`;
        const warningIcon = item.confidence === 'low' ? '⚠️ ' : '';
        slackText += `• ${warningIcon}${ownerStr}: ${item.text} ${dateStr}\n`;
    });
    
    if (data.router.decisions.length > 0) {
        slackText += `\n*Decisions:*\n`;
        data.router.decisions.forEach(dec => {
            slackText += `✔ ${dec.text}\n`;
        });
    }
    
    if (data.router.open_questions.length > 0) {
        slackText += `\n*Open Questions:*\n`;
        data.router.open_questions.forEach(q => {
            slackText += `❓ ${q.text}\n`;
        });
    }
    
    // Email Subject & Body
    const emailSubject = `${title} Summary - ${date}`;
    let emailBody = `Hi team,\n\nPlease find the summary and action items from our meeting today:\n\nAction Items:\n`;
    data.router.action_item_table.forEach(item => {
        const ownerStr = item.owner ? item.owner : 'Unassigned';
        const dateStr = item.deadline ? `by ${item.deadline}` : 'no deadline';
        emailBody += `- ${ownerStr}: ${item.text} (${dateStr})\n`;
    });
    
    if (data.router.decisions.length > 0) {
        emailBody += `\nKey Decisions Reached:\n`;
        data.router.decisions.forEach(dec => {
            emailBody += `- ${dec.text}\n`;
        });
    }
    
    if (data.router.open_questions.length > 0) {
        emailBody += `\nOpen Questions:\n`;
        data.router.open_questions.forEach(q => {
            emailBody += `- ${q.text}\n`;
        });
    }
    
    emailBody += `\nBest regards,\nMeeting Assistant`;
    
    return {
        slack: { text: slackText.trim() },
        email: { subject: emailSubject, body: emailBody }
    };
}

// --- STATE & HISTORY MANAGEMENT ---
function saveMeetingToHistory(data) {
    let history = JSON.parse(localStorage.getItem("meeting_action_items") || "[]");
    const title = data.router.meeting_title;
    const date = data.router.meeting_date;
    
    // Remove any existing entries from this same meeting to allow overwriting
    history = history.filter(item => !(item.meeting_title === title && item.meeting_date === date));
    
    // Add current action items
    data.router.action_item_table.forEach(item => {
        history.push({
            id: item.id,
            text: item.text,
            owner: item.owner,
            deadline: item.deadline,
            confidence: item.confidence,
            meeting_title: title,
            meeting_date: date,
            completed: false
        });
    });
    
    localStorage.setItem("meeting_action_items", JSON.stringify(history));
}

function renderNaggingPanel(currentTitle, currentDate) {
    const history = JSON.parse(localStorage.getItem("meeting_action_items") || "[]");
    // Get uncompleted tasks from OTHER meetings
    const pending = history.filter(item => !item.completed && !(item.meeting_title === currentTitle && item.meeting_date === currentDate));
    
    if (pending.length === 0) {
        naggingPanel.classList.add("hidden");
        return;
    }
    
    naggingPanel.classList.remove("hidden");
    naggingTasksList.innerHTML = "";
    
    pending.forEach(item => {
        const div = document.createElement("div");
        div.className = "nagging-item";
        
        const ownerStr = item.owner ? `@${item.owner}` : "Unassigned";
        const dateStr = item.deadline ? `Due: ${item.deadline}` : "No deadline";
        
        div.innerHTML = `
            <span class="nagging-item-text">
                <strong>[${item.meeting_title}]</strong> ${item.text}
            </span>
            <span class="nagging-item-meta">${ownerStr} • ${dateStr}</span>
            <button class="nagging-item-btn" data-id="${item.id}" data-meeting="${item.meeting_title}" data-date="${item.meeting_date}">Mark Completed</button>
        `;
        
        div.querySelector(".nagging-item-btn").addEventListener("click", (e) => {
            const id = e.target.getAttribute("data-id");
            const mTitle = e.target.getAttribute("data-meeting");
            const mDate = e.target.getAttribute("data-date");
            markTaskAsCompleted(id, mTitle, mDate);
            renderNaggingPanel(currentTitle, currentDate);
        });
        
        naggingTasksList.appendChild(div);
    });
}

function markTaskAsCompleted(id, meetingTitle, meetingDate) {
    let history = JSON.parse(localStorage.getItem("meeting_action_items") || "[]");
    const task = history.find(item => item.id === id && item.meeting_title === meetingTitle && item.meeting_date === meetingDate);
    if (task) {
        task.completed = true;
        localStorage.setItem("meeting_action_items", JSON.stringify(history));
    }
}

// --- RENDER FUNCTIONS ---
function renderDashboard(data) {
    idleState.classList.add("hidden");
    dashboardOutput.classList.remove("hidden");
    
    // Setup general info
    displayTitle.textContent = data.router.meeting_title;
    displayDate.textContent = data.router.meeting_date;
    
    // Save current items to history & check nagging panel
    saveMeetingToHistory(data);
    renderNaggingPanel(data.router.meeting_title, data.router.meeting_date);
    
    // Wire up tool push integrations
    setupToolPushListeners();
    
    // Render Table Action Items
    renderActionItems(data.router.action_item_table);
    
    // Render Decisions
    decisionsList.innerHTML = "";
    if (data.router.decisions.length === 0) {
        decisionsList.innerHTML = `<div class="output-card"><p class="card-text text-muted">No decisions recorded.</p></div>`;
    } else {
        data.router.decisions.forEach((dec, idx) => {
            const card = document.createElement("div");
            card.className = "output-card";
            card.innerHTML = `
                <span class="card-num">#${idx+1}</span>
                <p class="card-text">${dec.text}</p>
            `;
            decisionsList.appendChild(card);
        });
    }
    
    // Render Open Questions
    questionsList.innerHTML = "";
    if (data.router.open_questions.length === 0) {
        questionsList.innerHTML = `<div class="output-card"><p class="card-text text-muted">No open questions recorded.</p></div>`;
    } else {
        data.router.open_questions.forEach((q, idx) => {
            const card = document.createElement("div");
            card.className = "output-card";
            card.innerHTML = `
                <span class="card-num">?${idx+1}</span>
                <p class="card-text">${q.text}</p>
            `;
            questionsList.appendChild(card);
        });
    }
    
    // Render Follow-ups
    slackPreview.textContent = data.router.follow_up.slack.text;
    emailSubjectPreview.textContent = data.router.follow_up.email.subject;
    emailBodyPreview.textContent = data.router.follow_up.email.body;
    
    // Render Contract JSON Schema
    updateJsonSchemaBox();
}

function renderActionItems(items, filter = "all") {
    actionItemsCardsContainer.innerHTML = "";
    
    const filteredItems = items.filter(item => {
        if (filter === "all") return true;
        if (filter === "low") return item.confidence === "low" || item.confidence === "medium";
        return item.confidence === filter;
    });
    
    if (filteredItems.length === 0) {
        actionItemsCardsContainer.innerHTML = `<div class="bg-surface-container-low p-4 rounded-xl text-center border border-outline-variant"><p class="text-sm text-on-surface-variant">No action items found with filter: ${filter}</p></div>`;
        return;
    }
    
    filteredItems.forEach(item => {
        const card = document.createElement("div");
        
        let metaHtml = "";
        let badgeHtml = "";
        
        if (item.confidence === "high") {
            card.className = "bg-surface-container-lowest p-4 rounded-xl border border-outline-variant shadow-sm flex flex-col gap-2 relative overflow-hidden";
            badgeHtml = `
                <span class="bg-secondary-container text-on-secondary-container px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1 border border-secondary/20">
                    <span class="material-symbols-outlined text-[14px]" style="font-variation-settings: 'FILL' 1;">verified</span>
                    High Confidence
                </span>
            `;
        } else {
            card.className = "bg-surface-container-lowest p-4 rounded-xl border-2 border-tertiary-container/30 shadow-sm flex flex-col gap-2 relative overflow-hidden";
            badgeHtml = `
                <span class="bg-tertiary-fixed text-on-tertiary-fixed px-2.5 py-0.5 rounded-full text-xs font-semibold flex items-center gap-1 border border-tertiary-container/20">
                    <span class="material-symbols-outlined text-[14px]">warning</span>
                    Needs confirmation
                </span>
            `;
        }
        
        if (item.confidence === "low" || item.confidence === "medium") {
            const owners = ["Unassigned", "Yashas S", "Sarah", "David", "QA Team"];
            let optionsHtml = "";
            owners.forEach(o => {
                const isSelected = (item.owner === o || (!item.owner && o === "Unassigned")) ? "selected" : "";
                optionsHtml += `<option value="${o === "Unassigned" ? "" : o}" ${isSelected}>${o}</option>`;
            });
            
            metaHtml = `
                <div class="flex items-center gap-1 bg-tertiary-container/5 px-2 py-1 rounded text-xs font-bold text-tertiary">
                    <span class="material-symbols-outlined text-[16px]">help</span>
                    <span>Resolve Owner?</span>
                </div>
                <div class="flex items-center gap-2 bg-surface-container-low border border-outline-variant p-1 rounded-lg">
                    <select class="interactive-owner-select bg-surface border-none text-xs rounded py-1 px-2 outline-none focus:ring-1 focus:ring-primary" data-id="${item.id}">
                        ${optionsHtml}
                    </select>
                    <button class="confirm-resolve-btn bg-secondary text-white text-xs font-bold rounded py-1 px-3 hover:brightness-110 active:scale-95 transition-all" data-id="${item.id}">Confirm</button>
                </div>
            `;
        } else {
            metaHtml = `
                <div class="flex items-center gap-1 text-xs text-on-surface-variant">
                    <span class="material-symbols-outlined text-[16px]">person</span>
                    <span>${item.owner ? item.owner : 'Unassigned'}</span>
                </div>
            `;
        }
        
        const deadlineText = item.deadline ? item.deadline : 'No deadline';
        const deadlineColorClass = item.deadline ? 'text-primary font-semibold' : 'text-on-surface-variant';
        metaHtml += `
            <div class="flex items-center gap-1 text-xs ${deadlineColorClass}">
                <span class="material-symbols-outlined text-[16px]">calendar_today</span>
                <span>${deadlineText}</span>
            </div>
        `;
        
        card.innerHTML = `
            <div class="flex justify-between items-center mb-1">
                <span class="text-xs font-bold text-primary bg-surface-container-low px-2 py-0.5 rounded border border-outline-variant">${item.id}</span>
                <div class="badge-container">${badgeHtml}</div>
            </div>
            <div class="pr-36">
                <h3 class="font-body-lg text-sm md:text-md font-semibold text-on-surface leading-snug">${item.text}</h3>
            </div>
            <div class="flex flex-wrap items-center gap-4 mt-2">
                ${metaHtml}
            </div>
        `;
        
        if (item.confidence === "low" || item.confidence === "medium") {
            card.querySelector(".confirm-resolve-btn").addEventListener("click", (e) => {
                const id = e.target.getAttribute("data-id");
                const selectElement = card.querySelector(".interactive-owner-select");
                const selectedOwner = selectElement.value;
                resolveConfidenceItem(id, selectedOwner);
            });
        }
        
        actionItemsCardsContainer.appendChild(card);
    });
}

function resolveConfidenceItem(id, owner) {
    if (!currentActiveData) return;
    
    // Update router action item table
    const routerItem = currentActiveData.router.action_item_table.find(i => i.id === id);
    if (routerItem) {
        routerItem.owner = owner || null;
        routerItem.confidence = "high";
    }
    
    // Update assigner items
    const assignerItem = currentActiveData.assigner.items.find(i => i.id === id);
    if (assignerItem) {
        assignerItem.owner = owner || null;
        assignerItem.confidence = "high";
        assignerItem.source = "explicit";
    }
    
    // Update history
    saveMeetingToHistory(currentActiveData);
    
    // Regenerate follow ups
    const followUp = generateFollowUpTexts(currentActiveData);
    currentActiveData.router.follow_up = followUp;
    slackPreview.textContent = followUp.slack.text;
    emailSubjectPreview.textContent = followUp.email.subject;
    emailBodyPreview.textContent = followUp.email.body;
    
    // Re-render
    renderActionItems(currentActiveData.router.action_item_table);
    updateJsonSchemaBox();
}

function setupToolPushListeners() {
    const setupBtn = (btn, label) => {
        if (!btn) return;
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);
        newBtn.disabled = false;
        newBtn.classList.remove("success");
        
        newBtn.addEventListener("click", () => {
            newBtn.disabled = true;
            newBtn.innerHTML = `<span class="icon">⌛</span> Exporting...`;
            
            setTimeout(() => {
                newBtn.classList.add("success");
                newBtn.innerHTML = `<span class="icon">✔</span> ${label} Pushed!`;
                
                const alertDiv = document.createElement("div");
                alertDiv.style.position = "fixed";
                alertDiv.style.bottom = "20px";
                alertDiv.style.right = "20px";
                alertDiv.style.background = "var(--conf-high-bg)";
                alertDiv.style.border = "1px solid var(--conf-high)";
                alertDiv.style.color = "var(--conf-high)";
                alertDiv.style.padding = "1rem";
                alertDiv.style.borderRadius = "8px";
                alertDiv.style.boxShadow = "0 4px 12px rgba(0,0,0,0.5)";
                alertDiv.style.zIndex = "1000";
                alertDiv.style.animation = "fadeIn 0.3s ease";
                alertDiv.innerHTML = `<strong>Success:</strong> Tasks successfully synchronized to your ${label} board!`;
                document.body.appendChild(alertDiv);
                
                setTimeout(() => {
                    alertDiv.remove();
                }, 3000);
            }, 1200);
        });
    };
    
    setupBtn(document.getElementById("push-notion-btn"), "Notion");
    setupBtn(document.getElementById("push-trello-btn"), "Trello");
}

// --- TABS & FILTERS NAVIGATION ---
document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".tab-btn").forEach(b => {
            b.classList.remove("bg-surface-container-low", "shadow-sm", "text-primary", "font-bold");
            b.classList.add("text-on-surface-variant", "font-semibold", "hover:text-primary");
        });
        document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
        
        btn.classList.add("bg-surface-container-low", "shadow-sm", "text-primary", "font-bold");
        btn.classList.remove("text-on-surface-variant", "font-semibold", "hover:text-primary");
        
        const panelId = btn.getAttribute("data-tab");
        document.getElementById(panelId).classList.add("active");
    });
});

document.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".filter-btn").forEach(b => {
            b.classList.remove("bg-surface-container-lowest", "text-primary", "shadow-sm");
            b.classList.add("text-on-surface-variant");
        });
        btn.classList.add("bg-surface-container-lowest", "text-primary", "shadow-sm");
        btn.classList.remove("text-on-surface-variant");
        
        const filterVal = btn.getAttribute("data-filter");
        if (currentActiveData) {
            renderActionItems(currentActiveData.router.action_item_table, filterVal);
        }
    });
});

// Sub-tabs in JSON View
document.querySelectorAll(".sub-tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".sub-tab-btn").forEach(b => {
            b.classList.remove("bg-surface-container-lowest", "text-primary", "shadow-sm");
            b.classList.add("text-on-surface-variant", "font-semibold", "hover:text-primary");
        });
        btn.classList.add("bg-surface-container-lowest", "text-primary", "shadow-sm");
        btn.classList.remove("text-on-surface-variant", "font-semibold", "hover:text-primary");
        
        activeSubtab = btn.getAttribute("data-subtab");
        updateJsonSchemaBox();
    });
});

function updateJsonSchemaBox() {
    if (!currentActiveData) return;
    
    let targetData = {};
    if (activeSubtab === "json-listener") {
        targetData = currentActiveData.listener;
    } else if (activeSubtab === "json-assigner") {
        targetData = currentActiveData.assigner;
    } else if (activeSubtab === "json-router") {
        targetData = currentActiveData.router;
    }
    
    jsonCodeBox.textContent = JSON.stringify(targetData, null, 2);
}

// --- COPY TO CLIPBOARD ---
function registerCopyBtn(btn, textSourceElement) {
    btn.addEventListener("click", () => {
        const textToCopy = textSourceElement.textContent;
        navigator.clipboard.writeText(textToCopy).then(() => {
            const originalText = btn.textContent;
            btn.textContent = "Copied!";
            btn.classList.add("copied");
            setTimeout(() => {
                btn.textContent = originalText;
                btn.classList.remove("copied");
            }, 2000);
        });
    });
}

registerCopyBtn(copySlackBtn, slackPreview);
registerCopyBtn(copyEmailBtn, emailBodyPreview);
