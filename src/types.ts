export interface Service {
  id: string;
  title: string;
  iconName: string; // Used to select Lucide icons dynamically
}

export interface Experience {
  id: string;
  title: string;
  companyName: string;
  iconBg: string;
  date: string;
  points: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  tags: {
    name: string;
    color: string; // tailwind color class e.g., 'text-blue-400'
  }[];
  sourceCodeLink?: string;
  liveLink?: string;
  imageUrl?: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}
