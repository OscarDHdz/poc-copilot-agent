# Copilot POC Agent PR Reviewer

This is a repository to showcase how custom copilot agents are capable of reviewing PRs automatically.

## Overview
Testing a change in thi file to open a PR
This custom GitHub Copilot agent responds to pull request review requests with "hello world" as a proof of concept. It demonstrates the basic structure and implementation of a Copilot extension agent.

## Project Structure

```
.
├── src/
│   └── index.ts          # Main agent server implementation
├── agent.config.json     # Agent configuration and metadata
├── package.json          # Node.js dependencies
├── tsconfig.json         # TypeScript configuration
└── README.md             # This file
```

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the project:**
   ```bash
   npm run build
   ```

3. **Start the agent:**
   ```bash
   npm start
   ```

   For development with auto-rebuild:
   ```bash
   npm run watch
   ```

## Usage

The agent exposes three endpoints:

- **Health Check:** `GET /health` - Check if the agent is running
- **Agent Endpoint:** `POST /agent` - Generic agent endpoint
- **Copilot Endpoint:** `POST /copilot/chat/completions` - GitHub Copilot Extension Protocol endpoint

### Testing the Agent

You can test the agent using curl:

```bash
# Health check
curl http://localhost:3000/health

# Test PR review request
curl -X POST http://localhost:3000/agent \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {"role": "user", "content": "Can you review this PR?"}
    ]
  }'

# Test with Copilot protocol
curl -X POST http://localhost:3000/copilot/chat/completions \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {"role": "user", "content": "Review this pull request"}
    ]
  }'
```

## How It Works

1. The agent listens for incoming requests on port 3000 (configurable via `PORT` environment variable)
2. When a request contains keywords like "review", "pr", or "pull request", it responds with "hello world"
3. The agent supports both a generic endpoint and the GitHub Copilot Extension Protocol format

## Configuration

- **Port:** Set via `PORT` environment variable (default: 3000)
- **Agent config:** See [agent.config.json](agent.config.json) for agent metadata

## Next Steps

To enhance this agent:

- Add actual PR review logic (fetch PR data, analyze code, provide feedback)
- Integrate with GitHub API for PR information
- Add authentication/authorization
- Implement more sophisticated response generation
- Add error handling and logging
- Deploy to a production environment

## License

MIT

