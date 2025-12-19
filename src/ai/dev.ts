'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/plagiarism-check-flow.ts';
import '@/ai/flows/search-flow.ts';
import '@/ai/flows/assistant-flow.ts';
