// External links. The app repository keeps its old name until the rename in
// phase 0 of the plan; change REPO here and every link follows.
export const REPO = 'nevespvasco/WhisperBrain';
export const REPO_URL = `https://github.com/${REPO}`;
export const REPO_API = `https://api.github.com/repos/${REPO}`;

export const links = {
  github: REPO_URL,
  releases: `${REPO_URL}/releases`,
  latest: `${REPO_URL}/releases/latest`,
  license: `${REPO_URL}/blob/main/LICENSE`,
  issues: `${REPO_URL}/issues`,
  readmePrivacy: `${REPO_URL}#privacy`,
  readmeFeatures: `${REPO_URL}#features`,
  readmeQuickStart: `${REPO_URL}#quick-start`,
  docs: `${REPO_URL}/tree/main/docs`,
  docMeetingNames: `${REPO_URL}/blob/main/docs/meeting-names.md`,
  docAssistant: `${REPO_URL}/blob/main/docs/assistant.md`,
  docMcp: `${REPO_URL}/blob/main/docs/mcp.md`,
  docIntegrations: `${REPO_URL}/blob/main/docs/integrations.md`,
  srcHttp: `${REPO_URL}/blob/main/src/server/http.js`,
  ollama: 'https://ollama.com',
};
