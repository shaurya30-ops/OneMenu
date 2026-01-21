import Redis from 'ioredis';

// Connect to local Redis instance
// In production, we would use process.env.REDIS_URL
const redis = new Redis({
  host: '127.0.0.1',
  port: 6379,
  maxRetriesPerRequest: 3,
});

redis.on('error', (err) => {
  console.warn('Redis connection issue:', err.message);
});

redis.on('connect', () => {
  console.log('Connected to Redis');
});

export default redis;
