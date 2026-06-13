
export enum AppState {
  DREAM_INPUT,
  PLAN_GENERATING,
  TEAM_BUILDING,
  DASHBOARD,
}

export interface Milestone {
  title: string;
  description: string;
  completed: boolean;
}

export interface DreamPlan {
  milestones: Milestone[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
}
