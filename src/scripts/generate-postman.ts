import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { convertV2 } from 'openapi-to-postmanv2';

type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

function parseJsonValue(text: string): JsonValue {
  return JSON.parse(text) as JsonValue;
}

function isJsonObject(value: JsonValue): value is { [key: string]: JsonValue } {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

async function convertOpenApiToPostmanCollection(
  openapi: { [key: string]: JsonValue },
): Promise<{ [key: string]: JsonValue }> {
  return await new Promise((resolve, reject) => {
    convertV2({ type: 'json', data: openapi }, {}, (err, result) => {
      if (err) {
        reject(err);
        return;
      }

      if (!result.result) {
        reject(new Error(result.reason));
        return;
      }

      const collection = result.output[0]?.data;
      if (!collection) {
        reject(new Error('Postman collection not generated'));
        return;
      }

      resolve(collection);
    });
  });
}

async function generatePostmanCollection(): Promise<void> {
  const openApiPath = 'docs/openapi.json';
  const openApiText = await readFile(openApiPath, 'utf8');
  const parsed = parseJsonValue(openApiText);

  if (!isJsonObject(parsed)) {
    throw new Error('OpenAPI document must be a JSON object');
  }

  const collection = await convertOpenApiToPostmanCollection(parsed);
  const outputPath = 'postman/boilerplate.collection.json';

  await mkdir(dirname(outputPath), { recursive: true });
  await writeFile(outputPath, `${JSON.stringify(collection, null, 2)}\n`, 'utf8');
}

generatePostmanCollection().catch((error: Error) => {
  process.exitCode = 1;
  console.error(error);
});

