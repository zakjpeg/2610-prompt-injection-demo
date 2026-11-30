"use server";

import OpenAI from "openai";
import { ResponsesModel } from "openai/resources";

export async function sendPrompt(prompt: string, model: ResponsesModel) {
    const client = new OpenAI({
      apiKey: process.env['OPENAI_API_KEY'],
    });

    const response = client.responses.create({
      model: 'gpt-4o-mini',
      input: prompt
    });

    return response;
}