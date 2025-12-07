import { DashboardStats, EnvironmentResult, TrainingResult, Model } from '../types';

export const dashboardData: DashboardStats = {
  environments: 3,
  trainingRuns: 7,
  deployedModels: 2,
  recentActivity: [
    { action: "Environment created", name: "restaurant-bot-v2", time: "2 hours ago", status: "success" },
    { action: "Training completed", name: "gemma-2b-finetuned", time: "5 hours ago", status: "success" },
    { action: "Model deployed", name: "customer-service-v1", time: "1 day ago", status: "active" },
  ],
  stats: {
    userGoals: 16142,
    toolMethods: 36,
    avgRewardScore: 0.78,
  }
};

export const mockEnvironmentResult: EnvironmentResult = {
  id: "env-abc123",
  name: "restaurant-booking-v1",
  status: "ready",
  createdAt: "2025-01-15T10:30:00Z",
  metrics: {
    baselineScore: 0.108,
    optimizedScore: 0.158,
    improvementPct: 46.1,
    trainingTime: 41.5,
    numUserGoals: 16142,
    numToolMethods: 36,
  },
  fewShotDemos: [
    {
      userGoal: "Intent: FindRestaurants | Info: city=Oakland, cuisine=Italian",
      assistantResponse: "What city are you looking for?",
      userMessage: "I'm looking for Italian restaurants in Oakland.",
    },
    {
      userGoal: "Intent: BookHotel | Info: city=NYC, stars=5",
      assistantResponse: "Sure, I can help with that.",
      userMessage: "I need a 5-star hotel in NYC for next week.",
    }
  ],
  sampleConversation: [
    { role: "user", content: "I'm looking for a restaurant in Tokyo" },
    { role: "assistant", content: "What type of cuisine would you like?" },
    { role: "user", content: "Japanese, maybe sushi" },
    { role: "tool", name: "FindRestaurants", result: [{ name: "Sushi Dai", address: "Tsukiji Market" }] },
    { role: "assistant", content: "I found Sushi Dai at Tsukiji Market. Would you like to make a reservation?" },
  ],
};

export const mockTrainingResult: TrainingResult = {
  id: "train-xyz789",
  baseScore: 0.45,
  trainedScore: 0.78,
  improvementPct: 73.3,
  trainingTime: 1847, 
  modelPath: "checkpoints/gemma-finetuned-v1",
  sampleComparisons: [
    {
      prompt: "User: Find me a hotel in Paris",
      baseResponse: "OK",
      trainedResponse: "I'd be happy to help you find a hotel in Paris! What dates are you looking to stay, and do you have any preferences for star rating or amenities?",
    },
  ],
};

export const availableModels: Model[] = [
  { id: "gemma-finetuned-v1", name: "Gemma Fine-tuned v1", environment: "restaurant-booking-v1", score: 0.78 },
  { id: "gemma-finetuned-v2", name: "Gemma Fine-tuned v2", environment: "multi-domain-v1", score: 0.82 },
  { id: "base-gemma-2b", name: "Base Gemma 2B (unfinetuned)", environment: null, score: 0.45 },
];

export const mockToolMethods = [
  "FindRestaurants",
  "ReserveRestaurant",
  "SearchHotels",
  "BookHotel",
  "CheckFlightStatus",
  "BookFlight",
  "GetWeather",
  "RentCar",
];
