export interface ActivityItem {
  action: string;
  name: string;
  time: string;
  status: 'success' | 'active' | 'failed' | 'running';
}

export interface DashboardStats {
  environments: number;
  trainingRuns: number;
  deployedModels: number;
  recentActivity: ActivityItem[];
  stats: {
    userGoals: number;
    toolMethods: number;
    avgRewardScore: number;
  };
}

export interface EnvironmentConfig {
  dataset: string;
  numTrainDialogues: number;
  numEvalDialogues: number;
  strategy: 'bootstrap' | 'mipro';
  maxFewShot: number;
  optimizationModel: string;
  llmFallback: boolean;
}

export interface EnvironmentResult {
  id: string;
  name: string;
  status: string;
  createdAt: string;
  metrics: {
    baselineScore: number;
    optimizedScore: number;
    improvementPct: number;
    trainingTime: number;
    numUserGoals: number;
    numToolMethods: number;
  };
  fewShotDemos: {
    userGoal: string;
    assistantResponse: string;
    userMessage: string;
  }[];
  sampleConversation: ConversationTurn[];
}

export interface ConversationTurn {
  role: 'user' | 'assistant' | 'tool';
  content?: string;
  name?: string;
  result?: any;
  toolCall?: {
    name: string;
    args: any;
  };
}

export interface TrainingMetric {
  step: number;
  loss: number;
  reward: number;
}

export interface TrainingEvent {
  time: string;
  message: string;
  type: 'info' | 'progress' | 'success' | 'error';
}

export interface TrainingResult {
  id: string;
  baseScore: number;
  trainedScore: number;
  improvementPct: number;
  trainingTime: number;
  modelPath: string;
  sampleComparisons: {
    prompt: string;
    baseResponse: string;
    trainedResponse: string;
  }[];
}

export interface Model {
  id: string;
  name: string;
  environment: string | null;
  score: number;
}
