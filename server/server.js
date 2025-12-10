import express from 'express';
import cors from 'cors';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging Middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`, req.headers['content-type']);
  next();
});

// Serve static files from the uploads directory
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Configure Multer for file uploads
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadDir = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// Mock Data
let projects = [
  {
    id: 1,
    name: 'E-Commerce Platform',
    description: 'A full-featured online store built with React and Node.js.',
    image: 'https://placehold.co/600x400/png'
  },
  {
    id: 2,
    name: 'Portfolio Website',
    description: 'A personal portfolio website showcasing creative work.',
    image: 'https://placehold.co/600x400/png'
  },
  {
    id: 3,
    name: 'Task Management App',
    description: 'A productivity tool to help teams collaborate efficiently.',
    image: 'https://placehold.co/600x400/png'
  },
  {
    id: 4,
    name: 'Social Media Dashboard',
    description: 'Analytics dashboard for tracking social media performance.',
    image: 'https://placehold.co/600x400/png'
  }
];

let clients = [
  {
    id: 1,
    name: 'John Smith',
    designation: 'CEO, TechCorp',
    description: 'Excellent work! delivered on time and exceeded expectations.',
    image: 'https://placehold.co/100x100/png'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    designation: 'Marketing Director, CreativeInc',
    description: 'Professional, creative, and easy to work with. Highly recommended.',
    image: 'https://placehold.co/100x100/png'
  },
  {
    id: 3,
    name: 'Michael Brown',
    designation: 'Founder, StartupX',
    description: 'Transformed our vision into reality. The website looks amazing.',
    image: 'https://placehold.co/100x100/png'
  },
  {
    id: 4,
    name: 'Emily Davis',
    designation: 'Product Manager, Appify',
    description: 'Great attention to detail and clean code quality.',
    image: 'https://placehold.co/100x100/png'
  }
];

let contacts = [];
let subscribers = [];

// Helper to get full image URL
const getFullImageUrl = (req, filename) => {
  if (!filename) return null;
  if (filename.startsWith('http')) return filename;
  return `${req.protocol}://${req.get('host')}/uploads/${filename}`;
};

// --- Projects API ---

app.get('/api/projects', (req, res) => {
  res.json(projects);
});

app.get('/api/projects/:id', (req, res) => {
  const project = projects.find(p => p.id === parseInt(req.params.id));
  if (project) res.json(project);
  else res.status(404).json({ message: 'Project not found' });
});

app.post('/api/projects', upload.single('image'), (req, res) => {
  console.log('POST /api/projects Body:', req.body);
  console.log('POST /api/projects File:', req.file);
  
  if (!req.body) {
      return res.status(400).json({ message: 'Request body is missing' });
  }

  const { name, description } = req.body;
  const image = req.file ? getFullImageUrl(req, req.file.filename) : req.body.image;
  
  const newProject = {
    id: Date.now(),
    name,
    description,
    image
  };
  projects.push(newProject);
  res.status(201).json(newProject);
});

app.put('/api/projects/:id', upload.single('image'), (req, res) => {
  const id = parseInt(req.params.id);
  const index = projects.findIndex(p => p.id === id);
  
  if (index !== -1) {
    const { name, description } = req.body;
    const image = req.file ? getFullImageUrl(req, req.file.filename) : (req.body.image || projects[index].image);
    
    projects[index] = { ...projects[index], name, description, image };
    res.json(projects[index]);
  } else {
    res.status(404).json({ message: 'Project not found' });
  }
});

app.delete('/api/projects/:id', (req, res) => {
  const id = parseInt(req.params.id);
  projects = projects.filter(p => p.id !== id);
  res.json({ message: 'Project deleted' });
});

// --- Clients API ---

app.get('/api/clients', (req, res) => {
  res.json(clients);
});

app.get('/api/clients/:id', (req, res) => {
  const client = clients.find(c => c.id === parseInt(req.params.id));
  if (client) res.json(client);
  else res.status(404).json({ message: 'Client not found' });
});

app.post('/api/clients', upload.single('image'), (req, res) => {
  console.log('POST /api/clients Body:', req.body);
  
  if (!req.body) {
      return res.status(400).json({ message: 'Request body is missing' });
  }

  const { name, designation, description } = req.body;
  const image = req.file ? getFullImageUrl(req, req.file.filename) : req.body.image;
  
  const newClient = {
    id: Date.now(),
    name,
    designation,
    description,
    image
  };
  clients.push(newClient);
  res.status(201).json(newClient);
});

app.put('/api/clients/:id', upload.single('image'), (req, res) => {
  const id = parseInt(req.params.id);
  const index = clients.findIndex(c => c.id === id);
  
  if (index !== -1) {
    const { name, designation, description } = req.body;
    const image = req.file ? getFullImageUrl(req, req.file.filename) : (req.body.image || clients[index].image);
    
    clients[index] = { ...clients[index], name, designation, description, image };
    res.json(clients[index]);
  } else {
    res.status(404).json({ message: 'Client not found' });
  }
});

app.delete('/api/clients/:id', (req, res) => {
  const id = parseInt(req.params.id);
  clients = clients.filter(c => c.id !== id);
  res.json({ message: 'Client deleted' });
});

// --- Contacts API ---

app.get('/api/contacts', (req, res) => {
  res.json(contacts);
});

app.post('/api/contacts', (req, res) => {
  const { fullName, email, mobile, city } = req.body;
  const newContact = {
    id: Date.now(),
    fullName,
    email,
    mobile,
    city,
    createdAt: new Date().toISOString()
  };
  contacts.push(newContact);
  res.status(201).json({ message: 'Message sent successfully' });
});

// --- Subscribers API ---

app.get('/api/subscribers', (req, res) => {
  res.json(subscribers);
});

app.post('/api/subscribers', (req, res) => {
  const { email } = req.body;
  if (subscribers.find(s => s.email === email)) {
    return res.status(400).json({ message: 'Already subscribed' });
  }
  const newSubscriber = {
    id: Date.now(),
    email,
    subscribedAt: new Date().toISOString()
  };
  subscribers.push(newSubscriber);
  res.status(201).json({ message: 'Subscribed successfully' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
