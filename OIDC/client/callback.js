import { createRemoteJWKSet, jwtVerify } from "jose";
async function token() {
  try {
    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    const state = params.get("state");
    console.log("Authorization code:", code);
    console.log("state:", state);

    if (!code) {
      throw new Error("Authorization code not found");
    } else if (!state) {
      throw new Error("State not found");
    }

    console.log("Sending POST request to provider...");

    const res = await fetch("http://localhost:8000/oauth/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        grant_type: "authorization_code",
        code: code,
        client_id: "shop-app-123",
        redirect_uri: "http://localhost:5173/callback.html",
      }),
    });
    // console.log("Provider response status:", res.status);
    const responseText = await res.text();

    console.log("Provider raw response:", responseText);

    if (!res.ok) {
      throw new Error(`Token endpoint failed: ${res.status}`);
    }
    const data = await JSON.parse(responseText)

    console.log("Token response:", data);

    const JWKS = createRemoteJWKSet(
      new URL("http://localhost:8000/.well-known/jwks.json"),
    );

    const { payload, protectedHeader } = await jwtVerify(data.id_token, JWKS, {
      issuer: "http://localhost:8000",
      audience: "shop-app-123",
      algorithms: ["RS256"],
    });

    console.log("Verified ID Token:", payload);
    console.log("JWT Header:", protectedHeader);
  } catch (error) {
    console.error("Fetch error:", error);
  }
}
await token();
// export default token;
