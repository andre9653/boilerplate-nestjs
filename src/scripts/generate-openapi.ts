import 'reflect-metadata';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { createOpenApiDocument } from '../common/swagger';

async function generateOpenApi(): Promise<void> {
  const app = await NestFactory.create(AppModule, {
    logger: false,
    abortOnError: false,
  });

  try {
    await app.init();

    const document = createOpenApiDocument(app);
    const outputPath = 'docs/openapi.json';

    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, `${JSON.stringify(document, null, 2)}\n`, 'utf8');
    
    console.log(`✓ OpenAPI specification generated at ${outputPath}`);
  } catch (error) {
    console.error('Error generating OpenAPI:', error);
    if (error instanceof Error && error.stack) {
      console.error(error.stack);
    }
    throw error;
  } finally {
    await app.close();
  }
}

generateOpenApi().catch((error) => {
  console.error('Failed to generate OpenAPI:');
  console.error(error);
  process.exit(1);
});

