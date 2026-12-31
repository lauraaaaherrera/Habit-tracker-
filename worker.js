// Cloudflare Worker: backend seguro para consultar Notion.
// Configurar NOTION_TOKEN y NOTION_DATABASE_ID como secrets/variables
// en Cloudflare. No introducir el token en archivos públicos ni en GitHub.

export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };
    if (request.method === "OPTIONS") return new Response(null, {headers:cors});
    if (new URL(request.url).pathname !== "/api/habits") {
      return new Response("Not found", {status:404, headers:cors});
    }
    if (!env.NOTION_TOKEN || !env.NOTION_DATABASE_ID) {
      return Response.json({error:"Backend pendiente de configuración"}, {status:503, headers:cors});
    }
    // TODO: consultar la base "Progreso de hábitos" de Notion,
    // mapear Date + los siete checkboxes y devolver los días marcados.
    return Response.json({error:"La integración con Notion aún no está implementada"}, {status:501, headers:cors});
  }
};