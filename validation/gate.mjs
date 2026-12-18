const gate = {
  async fetch(request, env) {
    const headers = {
      "Cache-Control":"private, no-store",
      "X-Robots-Tag":"noindex, nofollow, noarchive",
      "Referrer-Policy":"no-referrer",
      "X-Content-Type-Options":"nosniff",
      "Content-Security-Policy":"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; form-action 'none'; base-uri 'none'"
    };
    const deny = () => new Response(null,{status:404,headers});
    const auth = request.headers.get("Authorization") ?? "";
    if (!["GET","HEAD"].includes(request.method) || !/^Bearer [a-f0-9]{64}$/.test(auth)
        || !(Number(env.EXPIRES) > Date.now())) return deny();
    const digest = await crypto.subtle.digest("SHA-256",new TextEncoder().encode(auth.slice(7)));
    if (Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,"0")).join("") !== env.DIGEST) return deny();
    if (new URL(request.url).pathname === "/index.html") return deny();
    const clean = new Request(request.url,{method:request.method,redirect:"manual"});
    const file = await env.ASSETS.fetch(clean);
    const response = new Response(file.body,file);
    for(const [k,v] of Object.entries(headers)) response.headers.set(k,v);
    response.headers.set("X-Check-Release",env.REVISION);
    return response;
  }
};
export default gate;
