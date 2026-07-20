import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { v4 as uuidv4 } from 'uuid';

dotenv.config({ path: '.env.local' });

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// In-memory database (replace with MongoDB in production)
const permits = new Map();
const users = new Map();
const approvals = new Map();

// Sample users
users.set('requester1', { id: 'requester1', name: 'John Requester', role: 'requester', pin: '1234' });
users.set('ccr1', { id: 'ccr1', name: 'Sarah CCR', role: 'ccr', pin: '5678' });
users.set('hse1', { id: 'hse1', name: 'Mike HSE', role: 'hse', pin: '9012' });

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Helper: Generate JSA using Gemini AI
async function generateJSA(workDescription) {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });
    const prompt = `You are a safety expert. Generate a Job Safety Analysis (JSA) for the following work:

Work Description: ${workDescription}

Provide in this format:
Hazards:
1. [hazard]

Controls:
1. [control]

PPE Required:
1. [ppe]

Be concise and practical.`;
    
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error('AI Error:', error);
    return 'AI Service unavailable. Please add controls manually.';
  }
}

// Routes

// 1. Login
app.post('/api/login', (req, res) => {
  const { username, pin } = req.body;
  const user = users.get(username);
  
  if (user && user.pin === pin) {
    res.json({ success: true, user });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// 2. Create PTW Request
app.post('/api/permits', (req, res) => {
  const { workDescription, location, requestedBy } = req.body;
  const permitId = uuidv4();
  
  const permit = {
    id: permitId,
    workDescription,
    location,
    requestedBy,
    status: 'pending',
    createdAt: new Date(),
    jsa: '',
    ccrApproval: null,
    hseApproval: null,
    executed: false,
    closed: false
  };
  
  permits.set(permitId, permit);
  res.json({ success: true, permit });
});

// 3. Get All Permits
app.get('/api/permits', (req, res) => {
  res.json(Array.from(permits.values()));
});

// 4. Get Single Permit
app.get('/api/permits/:id', (req, res) => {
  const permit = permits.get(req.params.id);
  if (permit) {
    res.json(permit);
  } else {
    res.status(404).json({ message: 'Permit not found' });
  }
});

// 5. Generate JSA
app.post('/api/permits/:id/jsa', async (req, res) => {
  const permit = permits.get(req.params.id);
  if (!permit) {
    return res.status(404).json({ message: 'Permit not found' });
  }
  
  const jsa = await generateJSA(permit.workDescription);
  permit.jsa = jsa;
  permit.status = 'jsa-generated';
  res.json({ success: true, jsa });
});

// 6. CCR Approval
app.post('/api/permits/:id/ccr-approve', (req, res) => {
  const { approved, comments, approvedBy } = req.body;
  const permit = permits.get(req.params.id);
  
  if (!permit) {
    return res.status(404).json({ message: 'Permit not found' });
  }
  
  permit.ccrApproval = { approved, comments, approvedBy, timestamp: new Date() };
  permit.status = approved ? 'ccr-approved' : 'ccr-rejected';
  res.json({ success: true, permit });
});

// 7. HSE Sign-Off
app.post('/api/permits/:id/hse-approve', (req, res) => {
  const { approved, precautions, approvedBy } = req.body;
  const permit = permits.get(req.params.id);
  
  if (!permit) {
    return res.status(404).json({ message: 'Permit not found' });
  }
  
  permit.hseApproval = { approved, precautions, approvedBy, timestamp: new Date() };
  permit.status = approved ? 'hse-approved' : 'hse-rejected';
  res.json({ success: true, permit });
});

// 8. Execute Permit
app.post('/api/permits/:id/execute', (req, res) => {
  const permit = permits.get(req.params.id);
  if (!permit) {
    return res.status(404).json({ message: 'Permit not found' });
  }
  
  permit.executed = true;
  permit.status = 'executing';
  res.json({ success: true, permit });
});

// 9. Close Permit
app.post('/api/permits/:id/close', (req, res) => {
  const permit = permits.get(req.params.id);
  if (!permit) {
    return res.status(404).json({ message: 'Permit not found' });
  }
  
  permit.closed = true;
  permit.status = 'closed';
  res.json({ success: true, permit });
});

// 10. Export to CSV
app.get('/api/permits/export/csv', (req, res) => {
  const permitList = Array.from(permits.values());
  let csv = 'ID,Work,Location,Status,Requester,Created\n';
  permitList.forEach(p => {
    csv += `${p.id},${p.workDescription},${p.location},${p.status},${p.requestedBy},${p.createdAt}\n`;
  });
  
  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=permits.csv');
  res.send(csv);
});

app.listen(PORT, () => {
  console.log(`PTW System running on http://localhost:${PORT}`);
});
