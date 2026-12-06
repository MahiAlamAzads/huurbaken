// Thin JS entrypoint forwarding to tsc-compiled NestJS serverless handler
// (preserves emitDecoratorMetadata required for NestJS Dependency Injection).
const handler = require('../dist/serverless').default;

module.exports = handler;
