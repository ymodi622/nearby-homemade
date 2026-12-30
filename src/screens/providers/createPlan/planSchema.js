import { z } from "zod";

export const CREATE_PLAN_STEPS = [
  { id: "basic", title: "Basic Info", icon: "description", description: "Let's start with the basics of your tiffin plan." },
  { id: "pricing", title: "Pricing", icon: "payments", description: "Decide how you want to charge your subscribers." },
  { id: "menu", title: "Menu", icon: "restaurant_menu", description: "Configure the contents of your daily meals." },
  { id: "attributes", title: "Attributes", icon: "star", description: "Tell us about the ingredients and cooking style.", isUSP: true },
  { id: "availability", title: "Availability", icon: "event_available", description: "Set your production limits and flexibility." },
  { id: "media", title: "Media", icon: "photo_library", description: "Visuals help in building trust with customers." },
  { id: "review", title: "Review", icon: "task_alt", description: "Almost done! Double-check everything." },
];

export const DAYS_OF_WEEK = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const STEP_VALIDATION_FIELDS = {
  basic: ["planName", "description", "mealType", "cuisineType"],
  pricing: ["dailyPrice", "weeklyPrice", "monthlyPrice", "minDuration", "trialAvailable", "trialPrice"],
  menu: ["menuType", "mealComponents", "weeklyMenu"],
  attributes: ["spiceLevel", "oilLevel", "specialTags"],
  availability: ["availableDays", "maxOrders"],
  media: ["images"],
  review: [],
};

const optionalPositiveNumber = z
  .union([z.string(), z.number()])
  .optional()
  .transform((val) => (val === "" || val === undefined || val === null ? "" : String(val)))
  .refine((val) => val === "" || (!Number.isNaN(Number(val)) && Number(val) > 0), {
    message: "Must be a positive amount in ₹",
  });

export const createPlanSchema = z
  .object({
    planName: z.string().trim().min(3, "Plan name must be at least 3 characters").max(100),
    description: z.string().trim().min(10, "Add a short description (min 10 characters)").max(500),
    mealType: z.enum(["Lunch", "Dinner", "Both"]),
    cuisineType: z.enum(["North Indian", "South Indian", "Gujarati", "Maharashtrian", "Jain", "Mixed", "Custom"]),
    dailyPrice: z
      .union([z.string(), z.number()])
      .transform((val) => String(val ?? "").trim())
      .refine((val) => val !== "" && !Number.isNaN(Number(val)) && Number(val) >= 40, {
        message: "Daily price must be at least ₹40",
      }),
    weeklyPrice: optionalPositiveNumber,
    monthlyPrice: optionalPositiveNumber,
    minDuration: z.enum(["7 days", "15 days", "30 days"]),
    trialAvailable: z.boolean(),
    trialPrice: optionalPositiveNumber,
    menuType: z.enum(["Fixed", "Dynamic"]),
    weeklyMenu: z.object({
      Mon: z.string(),
      Tue: z.string(),
      Wed: z.string(),
      Thu: z.string(),
      Fri: z.string(),
      Sat: z.string(),
      Sun: z.string(),
    }),
    mealComponents: z.object({
      rotiCount: z.number().int().min(0).max(12),
      extras: z.array(z.string()),
    }),
    spiceLevel: z.enum(["Mild", "Medium", "Spicy"]),
    oilLevel: z.enum(["Low", "Medium", "High"]),
    tasteStyle: z.string(),
    healthLevel: z.string(),
    specialTags: z.array(z.string()),
    maxOrders: z.coerce.number().int().min(5, "Minimum capacity is 5 orders/day").max(500),
    availableDays: z.array(z.string()).min(1, "Select at least one serving day"),
    isPaused: z.boolean(),
    allowSkip: z.boolean(),
    allowPause: z.boolean(),
    images: z.array(z.string().nullable()),
  })
  .superRefine((data, ctx) => {
    if (data.trialAvailable && (!data.trialPrice || Number(data.trialPrice) < 40)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["trialPrice"],
        message: "Enter a valid 3-day trial price (min ₹40/meal)",
      });
    }
  });

export const CREATE_PLAN_DEFAULTS = {
  planName: "",
  description: "",
  mealType: "Lunch",
  cuisineType: "North Indian",
  dailyPrice: "",
  weeklyPrice: "",
  monthlyPrice: "",
  minDuration: "7 days",
  trialAvailable: true,
  trialPrice: "",
  menuType: "Fixed",
  weeklyMenu: {
    Mon: "",
    Tue: "",
    Wed: "",
    Thu: "",
    Fri: "",
    Sat: "",
    Sun: "",
  },
  mealComponents: {
    rotiCount: 3,
    extras: ["Dal", "Rice", "1 Sabzi"],
  },
  spiceLevel: "Medium",
  oilLevel: "Low",
  tasteStyle: "Homely",
  healthLevel: "Healthy",
  specialTags: [],
  maxOrders: 20,
  availableDays: [...DAYS_OF_WEEK],
  isPaused: false,
  allowSkip: true,
  allowPause: true,
  images: Array(10).fill(null),
};
