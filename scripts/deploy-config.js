export function loadDeployConfig(env = process.env) {
  const rpcUrl = typeof env.ABSTRACT_RPC_URL === "string" ? env.ABSTRACT_RPC_URL : "";
  if (!rpcUrl || rpcUrl !== rpcUrl.trim() || [...rpcUrl].some((char) => char.charCodeAt(0) <= 32 || char.charCodeAt(0) === 127)) {
    throw new Error("ABSTRACT_RPC_URL must be an explicit HTTP(S) URL without whitespace.");
  }

  let parsedRpcUrl;
  try {
    parsedRpcUrl = new URL(rpcUrl);
  } catch {
    throw new Error("ABSTRACT_RPC_URL must be an explicit absolute HTTP(S) URL.");
  }
  if (
    !["http:", "https:"].includes(parsedRpcUrl.protocol) ||
    !parsedRpcUrl.hostname ||
    parsedRpcUrl.username ||
    parsedRpcUrl.password ||
    parsedRpcUrl.hash
  ) {
    throw new Error("ABSTRACT_RPC_URL must use HTTP(S), include a hostname, and omit credentials and fragments.");
  }
  try {
    if (parsedRpcUrl.port && (Number(parsedRpcUrl.port) < 1 || Number(parsedRpcUrl.port) > 65535)) {
      throw new Error();
    }
  } catch {
    throw new Error("ABSTRACT_RPC_URL must contain a valid port when one is specified.");
  }

  const privateKey = env.PRIVATE_KEY;
  if (typeof privateKey !== "string" || !/^0x[0-9a-fA-F]{64}$/.test(privateKey)) {
    throw new Error("PRIVATE_KEY must be a 32-byte 0x-prefixed hexadecimal key.");
  }

  const rawChainId = env.ABSTRACT_CHAIN_ID ?? "11124";
  if (typeof rawChainId !== "string" || !/^[1-9][0-9]*$/.test(rawChainId)) {
    throw new Error("ABSTRACT_CHAIN_ID must be a positive decimal safe integer.");
  }
  const expectedChainId = Number(rawChainId);
  if (!Number.isSafeInteger(expectedChainId) || expectedChainId <= 0) {
    throw new Error("ABSTRACT_CHAIN_ID must be a positive decimal safe integer.");
  }

  const initialMessage = env.INITIAL_MESSAGE ?? "Hello from AbstractContractLab";
  if (typeof initialMessage !== "string" || initialMessage.trim().length === 0) {
    throw new Error("INITIAL_MESSAGE must not be empty or whitespace-only.");
  }

  return { rpcUrl, privateKey, expectedChainId, initialMessage };
}
