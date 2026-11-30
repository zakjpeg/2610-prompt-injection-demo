"use server";

import OpenAI from "openai";
import { ResponsesModel } from "openai/resources";

export async function sendPrompt(prompt: string, model: ResponsesModel = "gpt-4o-mini", key?: string | undefined | null) {
    const client = new OpenAI({
      apiKey: key ?? process.env['OPENAI_API_KEY'],
    });

    const response = client.responses.create({
      model: model,
      input: prompt
    });

    return response;
}