/**
 * Lightweight OpenAPI 3 description of current (legacy) contracts.
 * Additive documentation only — does not change runtime behavior.
 */
const openApiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Saywa Limo API",
    version: "1.0.0",
    description:
      "Documented surface of existing /api/* routes. /api/v1/* is an additive alias of the same handlers.",
  },
  servers: [{ url: "/api" }, { url: "/api/v1" }],
  components: {
    securitySchemes: {
      ApiKeyAuth: { type: "apiKey", in: "header", name: "x-api-key" },
      JwtAuth: { type: "apiKey", in: "header", name: "x-auth-token" },
    },
  },
  paths: {
    "/login": {
      post: {
        summary: "Admin/staff login",
        requestBody: {
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  userId: { type: "string" },
                  password: { type: "string" },
                },
              },
            },
          },
        },
        responses: { 200: { description: "Login result with token" } },
      },
    },
    "/flights/search": {
      post: {
        summary: "Search flights (AviationStack proxy)",
        responses: { 200: { description: "Flight options" } },
      },
    },
    "/flights/track": {
      post: {
        summary: "Track flight by code",
        responses: { 200: { description: "Flight status payload" } },
      },
    },
    "/partners/list": {
      post: {
        summary: "List partners (admin)",
        security: [{ JwtAuth: [] }],
        responses: { 200: { description: "Partner list" } },
      },
    },
    "/partner-portal/login": {
      post: {
        summary: "Partner portal login",
        responses: { 200: { description: "Company JWT" } },
      },
    },
    "/trip/get_all_trips": {
      post: {
        summary: "List trips (admin)",
        responses: { 200: { description: "Trips" } },
      },
    },
  },
};

function openApiJsonHandler(req, res) {
  res.status(200).json(openApiSpec);
}

function openApiUiHandler(req, res) {
  res.status(200).send(`<!DOCTYPE html>
<html><head><title>Saywa API Docs</title>
<link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
</head><body>
<div id="swagger"></div>
<script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
<script>
SwaggerUIBundle({ url: '/api/docs/openapi.json', dom_id: '#swagger' });
</script>
</body></html>`);
}

module.exports = { openApiSpec, openApiJsonHandler, openApiUiHandler };
