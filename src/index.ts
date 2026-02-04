import express, { Request, Response } from 'express';
import bodyParser from 'body-parser';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(bodyParser.json());

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'ok', message: 'Copilot PR Reviewer Agent is running' });
});

// Main agent endpoint - handles Copilot agent requests
app.post('/agent', async (req: Request, res: Response) => {
  try {
    const { messages, context } = req.body;
    
    console.log('Received request:', JSON.stringify(req.body, null, 2));
    
    // Check if this is a PR review request
    const lastMessage = messages?.[messages.length - 1];
    const isPRReviewRequest = lastMessage?.content?.toLowerCase().includes('review') ||
                               lastMessage?.content?.toLowerCase().includes('pr') ||
                               lastMessage?.content?.toLowerCase().includes('pull request');
    
    if (isPRReviewRequest) {
      // Respond with "hello world" for PR review requests
      res.json({
        message: 'hello world',
        status: 'success'
      });
    } else {
      // Default response for other requests
      res.json({
        message: 'I can help review pull requests. Ask me to review a PR!',
        status: 'success'
      });
    }
  } catch (error) {
    console.error('Error processing request:', error);
    res.status(500).json({
      error: 'Internal server error',
      message: 'Failed to process agent request'
    });
  }
});

// GitHub Copilot Extension Protocol endpoint
app.post('/copilot/chat/completions', async (req: Request, res: Response) => {
  try {
    const { messages } = req.body;
    
    console.log('Copilot chat request:', JSON.stringify(req.body, null, 2));
    
    // Check if this is a PR review request
    const lastMessage = messages?.[messages.length - 1];
    const isPRReviewRequest = lastMessage?.content?.toLowerCase().includes('review') ||
                               lastMessage?.content?.toLowerCase().includes('pr') ||
                               lastMessage?.content?.toLowerCase().includes('pull request');
    
    if (isPRReviewRequest) {
      // Return response in Copilot Extension Protocol format
      res.json({
        choices: [{
          message: {
            role: 'assistant',
            content: 'hello world'
          },
          finish_reason: 'stop'
        }]
      });
    } else {
      res.json({
        choices: [{
          message: {
            role: 'assistant',
            content: 'I can help review pull requests. Ask me to review a PR!'
          },
          finish_reason: 'stop'
        }]
      });
    }
  } catch (error) {
    console.error('Error processing Copilot request:', error);
    res.status(500).json({
      error: {
        message: 'Internal server error',
        type: 'internal_error'
      }
    });
  }
});

app.listen(PORT, () => {
  console.log(`🤖 Copilot PR Reviewer Agent listening on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
  console.log(`Agent endpoint: http://localhost:${PORT}/agent`);
  console.log(`Copilot endpoint: http://localhost:${PORT}/copilot/chat/completions`);
});
