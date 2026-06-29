export interface Message { 
  role: string;
  content: string;
}

export interface HumanMessage extends Message {
  role: "human";
}

export interface AIMessage extends Message {
  role: "ai";
}