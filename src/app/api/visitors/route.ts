import { NextResponse } from 'next/server';


const VISITOR_TIMEOUT_MS = 15 * 1000;

const globalForVisitors = global as unknown as { visitorStore: Map<string, number> };
const visitorStore = globalForVisitors.visitorStore || new Map<string, number>();

if (process.env.NODE_ENV !== 'production') {
  globalForVisitors.visitorStore = visitorStore;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { sessionId } = body;

    if (sessionId) {
      visitorStore.set(sessionId, Date.now());
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 400 });
  }
}

export async function GET() {
  const now = Date.now();


  const entries = Array.from(visitorStore.entries());
  for (const [id, lastPing] of entries) {
    if (now - lastPing > VISITOR_TIMEOUT_MS) {
      visitorStore.delete(id);
    }
  }

  return NextResponse.json({ count: visitorStore.size });
}
