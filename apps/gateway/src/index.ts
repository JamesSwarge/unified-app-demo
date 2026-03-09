import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { v4 as uuidv4 } from 'uuid';

const app = express();
const PORT = process.env.PORT || 4000;

// ── Security ────────────────────────────────────────────────────────────
app.use(helmet());

// ── CORS ────────────────────────────────────────────────────────────────
app.use(
    cors({
        origin: [
            'http://localhost:3000',
            'http://localhost:3001',
            'http://localhost:3002',
            'http://host.localhost:3000',
            'http://clarity.localhost:3001',
            'http://broadcast.localhost:3002',
            /\.helo\.com$/,
        ],
        credentials: true,
        methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
        allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID', 'X-Trace-ID'],
    })
);

// ── Body Parser ─────────────────────────────────────────────────────────
app.use(express.json({ limit: '10mb' }));

// ── Request Tracing ─────────────────────────────────────────────────────
app.use((req, _res, next) => {
    req.headers['x-request-id'] = req.headers['x-request-id'] || uuidv4();
    req.headers['x-trace-id'] = req.headers['x-trace-id'] || uuidv4();
    next();
});

// ── Structured Logging ──────────────────────────────────────────────────
app.use(
    morgan((tokens, req, res) => {
        return JSON.stringify({
            timestamp: new Date().toISOString(),
            method: tokens.method(req, res),
            url: tokens.url(req, res),
            status: tokens.status(req, res),
            responseTime: `${tokens['response-time'](req, res)}ms`,
            requestId: req.headers['x-request-id'],
            traceId: req.headers['x-trace-id'],
            userAgent: tokens['user-agent'](req, res),
        });
    })
);

// ── Rate Limiting ───────────────────────────────────────────────────────
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 1000,
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: 'Too many requests, please try again later.' },
});

app.use(limiter);

// ── JWT Validation Middleware ───────────────────────────────────────────
function validateJWT(req: express.Request, res: express.Response, next: express.NextFunction) {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        // For POC, allow requests without JWT
        console.log(`[Gateway] No JWT token — allowing request in POC mode`);
        next();
        return;
    }

    const token = authHeader.split(' ')[1];

    // In production: verify against Keycloak's public key
    // For POC, we accept any Bearer token
    console.log(`[Gateway] JWT token present: ${token.substring(0, 20)}...`);
    next();
}

// ── Health Check ────────────────────────────────────────────────────────
app.get('/health', (_req, res) => {
    res.json({
        status: 'healthy',
        service: 'helo-gateway',
        timestamp: new Date().toISOString(),
        uptime: process.uptime(),
        version: '1.0.0',
    });
});

// ── API Routes ──────────────────────────────────────────────────────────

// Clarity API
app.use('/api/clarity', validateJWT, (_req, res) => {
    res.json({
        service: 'clarity',
        message: 'Clarity API is operational',
        data: {
            totalTasks: 1234,
            completed: 982,
            pending: 252,
            recentActivity: [
                { id: 1, action: 'Task completed', user: 'John H.', timestamp: new Date().toISOString() },
                { id: 2, action: 'Report generated', user: 'Jane D.', timestamp: new Date().toISOString() },
                { id: 3, action: 'Dashboard updated', user: 'System', timestamp: new Date().toISOString() },
            ],
        },
    });
});

// Broadcast API
app.use('/api/broadcast', validateJWT, (_req, res) => {
    res.json({
        service: 'broadcast',
        message: 'Broadcast API is operational',
        data: {
            activeStreams: 3,
            totalViewers: 2400,
            channels: ['Main Stage', 'Tech Talk', 'Community'],
            recentBroadcasts: [
                { id: 1, title: 'Q1 All Hands', viewers: 1200, duration: '45:30' },
                { id: 2, title: 'Product Launch', viewers: 890, duration: '32:15' },
            ],
        },
    });
});

// Platform API
app.use('/api/platform', validateJWT, (_req, res) => {
    res.json({
        service: 'platform',
        message: 'Platform API is operational',
        data: {
            apps: ['clarity', 'broadcast'],
            activeUsers: 42,
            systemStatus: 'all systems operational',
        },
    });
});

// ── 404 Handler ─────────────────────────────────────────────────────────
app.use((_req, res) => {
    res.status(404).json({
        error: 'Not Found',
        message: 'The requested resource does not exist',
        timestamp: new Date().toISOString(),
    });
});

// ── Error Handler ───────────────────────────────────────────────────────
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error('[Gateway] Error:', err);
    res.status(500).json({
        error: 'Internal Server Error',
        message: process.env.NODE_ENV === 'production' ? 'An unexpected error occurred' : err.message,
        timestamp: new Date().toISOString(),
    });
});

// ── Start Server ────────────────────────────────────────────────────────
app.listen(PORT, () => {
    console.log(`\n🚀 Helo API Gateway`);
    console.log(`   ├── Status:  Running`);
    console.log(`   ├── Port:    ${PORT}`);
    console.log(`   ├── Health:  http://localhost:${PORT}/health`);
    console.log(`   ├── Clarity: http://localhost:${PORT}/api/clarity`);
    console.log(`   └── Broadcast: http://localhost:${PORT}/api/broadcast\n`);
});

export default app;
