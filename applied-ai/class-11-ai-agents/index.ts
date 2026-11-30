import { GoogleGenAI } from "@google/genai";
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({apiKey: GEMINI_API_KEY});

// const stream = await ai.interactions.create({
//   model: "gemini-3.1-flash-lite",
//   input: "Count from 1 to 25.",
//   stream: true
// });

// for await (const event of stream) {
//   if (event.event_type === "step.delta") {
//     if (event.delta.type === "text") {
//       process.stdout.write(event.delta.text);
//     }
//   }
// }

// 1. Define the tool

const getWeather = (location: string) => {
  /* Gets the weather for a given location. */
  return `The weather in ${location} is sunny.`;
};

// 2. Send the request with tools
let interaction = await ai.interactions.create({
  model: 'gemini-3.1-flash-lite',
  input: 'What is the weather in Mountain View, CA?',
  tools: [
    {
      type: 'function',
      name: 'get_weather',
      description: 'Gets the weather for a given location.',
      parameters: {
        type: 'object',
        properties: {
          location: {
            type: 'string',
            description: 'The city and state, e.g. San Francisco, CA',
          },
        },
        required: ['location'],
      },
    },
  ],
});

// console.dir(interaction, { depth: null });
console.log(`token ${interaction.usage?.total_tokens}`);


// 3. Handle the tool call
for (const output of interaction.steps ?? []) {
  if (output.type === 'function_call') {
    console.log(
        `Tool Call: ${output.name}(${JSON.stringify(output.arguments)})`);

    // Execute your actual function here
    // Note: ensure arguments match your function signature
    const result = getWeather(JSON.stringify(output.arguments.location));

    // Send result back to the model
    interaction = await ai.interactions.create({
      model: 'gemini-3.1-flash-lite',
      previous_interaction_id: interaction.id,
      input: [
        {
          type: 'function_result',
          name: output.name,
          call_id: output.id,
          result: result,
        },
      ],
    });

    // console.debug(`Response: ${JSON.stringify(interaction)}`);
    console.log(interaction.output_text)
  }
}