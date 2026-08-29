export interface Service {
  number: string;
  name: string;
  description: string;
}

export const SERVICES: Service[] = [
  {
    number: "01",
    name: "Languages",
    description: "Java, JavaScript, TypeScript, Python, SQL, HTML5, CSS3",
  },
  {
    number: "02",
    name: "Backend & Frameworks",
    description:
      "Spring Boot, Spring Security, Hibernate/JPA, Node.js, Express.js, LangChain",
  },
  {
    number: "03",
    name: "Frontend",
    description: "React.js, Vite, Tailwind CSS, Bootstrap, React Query, Zustand",
  },
  {
    number: "04",
    name: "Databases & Tools",
    description:
      "MongoDB, MySQL, PostgreSQL, Redis, Docker, Git & GitHub, Postman, Swagger, Maven",
  },
  {
    number: "05",
    name: "AI & Integrations",
    description: "LangChain, RAG, Hugging Face, Razorpay, Cloudinary, WebSocket",
  },
];