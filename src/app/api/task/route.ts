
import { PrismaClient } from '@prisma/client';
import { NextResponse } from 'next/server';

const prisma = new PrismaClient();

// LIRE
export async function GET() {

  try {
    const tasks = await prisma.Task.findMany({
      orderBy: { createdAt: 'desc' }
    })
    return NextResponse.json(tasks)
  }


  catch (error) {
    console.error('Failed to fetch tasks:', error);
    return NextResponse.json({ error: 'Failed to fetch  task' }, { status: 500 });
  }
}

// AJOUTER
// AJOUTER
export async function POST(request: Request ) {
  try {
    const { title } = await request.json()
    const task = await prisma.Task.create({
      data: { title }
    })
    return NextResponse.json(task)
  } catch (error) {
       console.error('Failed to create task:', error);
    return NextResponse.json({ error: 'Erreur création' }, { status: 500 })
  }
}
    