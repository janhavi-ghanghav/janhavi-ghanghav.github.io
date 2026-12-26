const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const canWrite = ([cmd, key, a, b, ...rest]) => {
  if (rest.length || !String(key).startsWith('analytics:')) return false;
  if (cmd === 'INCR') return a === undefined;
  if (cmd === 'EXPIRE')
    return String(key).startsWith('analytics:daily:') && a === '2592000' && b === undefined;
  if (key !== 'analytics:events') return false;
  if (cmd === 'LPUSH') return typeof a === 'string' && a.length < 500 && b === undefined;
  return cmd === 'LTRIM' && a === '0' && b === '49';
};

const canRead = ([cmd, key]) =>
  ['GET', 'LRANGE'].includes(cmd) && String(key).startsWith('analytics:');

export async function POST(req) {
  const commands = await req.json().catch(() => null);
  if (!Array.isArray(commands) || commands.length > 60 || !commands.every(Array.isArray))
    return json({ error: 'Bad request' }, 400);

  const password = process.env.LOGGER_PASSWORD;
  const isAdmin = password && req.headers.get('x-password') === password;
  if (!commands.every(c => canWrite(c) || (isAdmin && canRead(c))))
    return json({ error: 'Forbidden' }, 403);

  const res = await fetch(`${process.env.UPSTASH_REDIS_REST_URL}/pipeline`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}` },
    body: JSON.stringify(commands),
  });
  return json(await res.json(), res.status);
}