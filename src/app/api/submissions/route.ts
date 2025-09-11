import { NextResponse } from 'next/server';
import { approveArtwork, rejectArtwork, getPendingArtworks, getArtworks } from '@/lib/data';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status') || 'pending';
  if (status === 'pending') {
    const pending = await getPendingArtworks();
    return NextResponse.json({ submissions: pending });
  }
  const items = await getArtworks(status as any);
  return NextResponse.json({ submissions: items });
}

export async function PATCH(request: Request) {
  try {
    const { id, action } = await request.json();
    if (!id || !action) {
      return NextResponse.json({ error: 'Missing id or action' }, { status: 400 });
    }
    if (action === 'approve') {
      await approveArtwork(id);
    } else if (action === 'reject') {
      await rejectArtwork(id);
    } else {
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
