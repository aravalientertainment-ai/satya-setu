'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/enhance-audio-expressiveness.ts';
import '@/ai/flows/generate-poster-flow.ts';
import '@/ai/flows/plagiarism-check-flow.ts';
import '@/ai/flows/search-flow.ts';
