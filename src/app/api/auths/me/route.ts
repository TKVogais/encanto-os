// app/api/auths/me/route.ts
import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import { Permissao } from '@/types/types.permissoes';

const SECRET_KEY = process.env.JWT_SECRET || '';

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('authToken')?.value;
    if (!token) return NextResponse.json([], { status: 401 });

    const decoded = jwt.verify(token, SECRET_KEY) as { permissoes: Permissao[] };
    return NextResponse.json(decoded.permissoes ?? []);
  } catch {
    return NextResponse.json([], { status: 401 });
  }
}
