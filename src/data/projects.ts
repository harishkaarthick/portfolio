export interface Project {
  number: string;
  name: string;
  category: "Personal Project";
  description: string;
  stack: string;
  link: string;
  liveDemo?: string;
  col1Image1: string;
  col1Image2: string;
  col2Image: string;
}

export const PROJECTS: Project[] = [
  {
    number: "01",
    name: "Multi-Vendor E-Commerce Marketplace",
    category: "Personal Project",
    description:
      "Full-featured e-commerce platform with vendor management, authentication, cart, payments, wallet, reviews, coupons, and admin dashboard.",
    stack: "Java · Spring Boot · MongoDB · Redis · React · Razorpay · Cloudinary · Docker",
    link: "https://github.com/harishkaarthick/ApexHK",
    liveDemo: "https://apexhk-frontend.onrender.com/",
    col1Image1: "/projects/project1-products.png",
    col1Image2: "/projects/project1-home.png",
    col2Image: "/projects/project1-hero.png",
  },
  {
    number: "02",
    name: "Enterprise Multi-Tenant SaaS Platform",
    category: "Personal Project",
    description:
      "Production-style SaaS supporting multi-workspace architecture, RBAC, invitations, email services, and enterprise dashboards.",
    stack: "Java · Spring Boot · Spring Security · PostgreSQL · Redis · Docker · React · TypeScript · Tailwind",
    link: "https://github.com/harishkaarthick/saas-platform.",
    col1Image1: "/projects/project2-workspace.png",
    col1Image2: "/projects/project2-dashboard.png",
    col2Image: "/projects/project2-landing.png",
  },
  {
    number: "03",
    name: "AI Document Chatbot (RAG)",
    category: "Personal Project",
    description:
      "AI-powered assistant that answers questions from uploaded documents using Retrieval-Augmented Generation.",
    stack: "Python · LangChain · ChromaDB · Hugging Face · Gemini/OpenAI APIs · Streamlit",
    link: "https://github.com/harishkaarthick",
    col1Image1: "/projects/project3-upload.png",
    col1Image2: "/projects/project3-analytics.png",
    col2Image: "/projects/project3-chat.png",
  },
];
