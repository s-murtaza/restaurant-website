import path from 'path';
import { readFile, writeFile } from 'fs/promises';
import { randomUUID } from 'crypto';

const ordersPath = path.join(process.cwd(), 'src', 'lib', 'data', 'orders.json');

export async function POST(request) {
  try {
    const body = await request.json();

    // basic validation
    if (!body || !body.customer || !body.items || !Array.isArray(body.items)) {
      return new Response(JSON.stringify({ message: 'Invalid order payload' }), { status: 400 });
    }

    let existing = [];
    try {
      const raw = await readFile(ordersPath, 'utf8');
      existing = raw.trim() ? JSON.parse(raw) : [];
      if (!Array.isArray(existing)) existing = [];
    } catch (err) {
      existing = [];
    }

    const newOrder = {
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      ...body,
    };

    existing.push(newOrder);

    // write back
    const data = JSON.stringify(existing, null, 2);
    await writeFile(ordersPath, data, 'utf8');

    return new Response(JSON.stringify({ id: newOrder.id }), { status: 201 });
  } catch (err) {
    console.error('Order save error', err);
    return new Response(JSON.stringify({ message: 'Server error' }), { status: 500 });
  }
}
