import { defineConfig } from '@hey-api/openapi-ts';

export default defineConfig({
  input: './docs/openapi.json',
  output: './sdk/generated',
  client: 'axios',
  plugins: [
    '@hey-api/client-axios',
    {
      name: '@hey-api/typescript',
      enums: 'javascript',
    },
    {
      name: '@tanstack/react-query',
    },
  ],
});
