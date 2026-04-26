export type ReviewStatus = "pending" | "in_progress" | "completed";
export type SubmissionStatus = "draft" | "submitted" | "under_review" | "graded";

export interface RubricCriterion {
  id: string;
  name: string;
  description: string;
  maxPoints: number;
}

export interface Rubric {
  id: string;
  title: string;
  criteria: RubricCriterion[];
}

export interface Assignment {
  id: string;
  title: string;
  course: string;
  courseCode: string;
  dueDate: string;
  description: string;
  rubricId: string;
}

export interface Submission {
  id: string;
  assignmentId: string;
  title: string;
  fileName: string;
  fileSize: string;
  submittedAt: string;
  status: SubmissionStatus;
  reviewsReceived: number;
  reviewsRequired: number;
  averageScore?: number;
}

export interface PeerReview {
  id: string;
  assignmentId: string;
  submissionTitle: string;
  anonymousAuthor: string; // e.g. "Student #A41F"
  course: string;
  courseCode: string;
  dueDate: string;
  status: ReviewStatus;
  pages: number;
  wordCount: number;
}

export const rubrics: Rubric[] = [
  {
    id: "r1",
    title: "Standard Essay Rubric",
    criteria: [
      { id: "c1", name: "Thesis & Argument", description: "Clarity and originality of the central argument.", maxPoints: 25 },
      { id: "c2", name: "Evidence & Analysis", description: "Quality and integration of supporting evidence.", maxPoints: 25 },
      { id: "c3", name: "Structure & Flow", description: "Logical organization and paragraph cohesion.", maxPoints: 20 },
      { id: "c4", name: "Writing Mechanics", description: "Grammar, syntax, and clarity of expression.", maxPoints: 15 },
      { id: "c5", name: "Citations & References", description: "Proper attribution and formatting.", maxPoints: 15 },
    ],
  },
  {
    id: "r2",
    title: "Technical Report Rubric",
    criteria: [
      { id: "c1", name: "Problem Definition", description: "Clear scope and motivation.", maxPoints: 20 },
      { id: "c2", name: "Methodology", description: "Soundness of approach.", maxPoints: 25 },
      { id: "c3", name: "Results & Data", description: "Validity and presentation of findings.", maxPoints: 25 },
      { id: "c4", name: "Discussion", description: "Interpretation and implications.", maxPoints: 20 },
      { id: "c5", name: "Format & Clarity", description: "Document structure and readability.", maxPoints: 10 },
    ],
  },
];

export const assignments: Assignment[] = [
  {
    id: "a1",
    title: "Essay on Renaissance Humanism",
    course: "European History",
    courseCode: "HIST 204",
    dueDate: "2026-05-12",
    description: "A 2,000-word essay analyzing the impact of humanist thought on Renaissance society.",
    rubricId: "r1",
  },
  {
    id: "a2",
    title: "Quantum Mechanics Lab Report",
    course: "Modern Physics",
    courseCode: "PHYS 311",
    dueDate: "2026-05-18",
    description: "Lab report on the double-slit experiment and wave-particle duality.",
    rubricId: "r2",
  },
  {
    id: "a3",
    title: "Algorithmic Complexity Analysis",
    course: "Data Structures",
    courseCode: "CS 220",
    dueDate: "2026-05-22",
    description: "Comparative analysis of sorting algorithms with empirical benchmarks.",
    rubricId: "r2",
  },
];

export const submissions: Submission[] = [
  {
    id: "s1",
    assignmentId: "a1",
    title: "Essay on Renaissance Humanism",
    fileName: "renaissance_humanism_final.pdf",
    fileSize: "1.2 MB",
    submittedAt: "2026-04-20",
    status: "under_review",
    reviewsReceived: 1,
    reviewsRequired: 3,
  },
  {
    id: "s2",
    assignmentId: "a2",
    title: "Quantum Mechanics Lab Report",
    fileName: "qm_lab_report_v3.pdf",
    fileSize: "2.4 MB",
    submittedAt: "2026-04-15",
    status: "graded",
    reviewsReceived: 3,
    reviewsRequired: 3,
    averageScore: 88.5,
  },
  {
    id: "s3",
    assignmentId: "a3",
    title: "Algorithmic Complexity Analysis",
    fileName: "complexity_analysis.pdf",
    fileSize: "0.9 MB",
    submittedAt: "",
    status: "draft",
    reviewsReceived: 0,
    reviewsRequired: 3,
  },
];

export const peerReviews: PeerReview[] = [
  {
    id: "pr1",
    assignmentId: "a1",
    submissionTitle: "Humanism and Civic Identity in Florence",
    anonymousAuthor: "Student #A41F",
    course: "European History",
    courseCode: "HIST 204",
    dueDate: "2026-05-02",
    status: "pending",
    pages: 8,
    wordCount: 2014,
  },
  {
    id: "pr2",
    assignmentId: "a2",
    submissionTitle: "Wave-Particle Duality: Experimental Observations",
    anonymousAuthor: "Student #B72C",
    course: "Modern Physics",
    courseCode: "PHYS 311",
    dueDate: "2026-05-04",
    status: "in_progress",
    pages: 12,
    wordCount: 3420,
  },
  {
    id: "pr3",
    assignmentId: "a3",
    submissionTitle: "Comparative Sort Benchmarks on Large Datasets",
    anonymousAuthor: "Student #D03E",
    course: "Data Structures",
    courseCode: "CS 220",
    dueDate: "2026-05-08",
    status: "pending",
    pages: 6,
    wordCount: 1820,
  },
  {
    id: "pr4",
    assignmentId: "a1",
    submissionTitle: "Erasmus and the Northern Renaissance",
    anonymousAuthor: "Student #F19A",
    course: "European History",
    courseCode: "HIST 204",
    dueDate: "2026-04-28",
    status: "completed",
    pages: 9,
    wordCount: 2235,
  },
];

export const stats = {
  reviewsAssigned: 12,
  reviewsCompleted: 8,
  submissions: 3,
  averageScore: 88.5,
};

export const getRubric = (id: string) => rubrics.find((r) => r.id === id);
export const getAssignment = (id: string) => assignments.find((a) => a.id === id);
