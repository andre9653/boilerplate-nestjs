declare module 'openapi-to-postmanv2' {
  export type JsonValue =
    | string
    | number
    | boolean
    | null
    | JsonValue[]
    | { [key: string]: JsonValue };

  export type OpenApiInput =
    | { type: 'json'; data: { [key: string]: JsonValue } }
    | { type: 'string'; data: string }
    | { type: 'file'; data: string };

  export type PostmanCollection = { [key: string]: JsonValue };

  export type ConvertV2Result =
    | {
        result: true;
        output: ReadonlyArray<{
          type: 'collection';
          data: PostmanCollection;
        }>;
      }
    | {
        result: false;
        reason: string;
      };

  export type ConvertCallback = (err: Error | null, result: ConvertV2Result) => void;

  export function convertV2(
    input: OpenApiInput,
    options: { [key: string]: JsonValue },
    cb: ConvertCallback,
  ): void;
}

