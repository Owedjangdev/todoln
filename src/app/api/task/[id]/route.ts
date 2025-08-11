import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// PUT = mettre à jour une tâche
export async function PUT(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.pathname.split('/').pop() || '';

    const { completed, title } = await request.json();

    const task = await prisma.task.update({
      where: { id }, // id est une string
      data: { completed, title }
    });

    return NextResponse.json(task);

  } catch (error) {
    console.error('Failed to update task:', error);
    return NextResponse.json({ error: 'Erreur lors de la mise à jour de la tâche' }, { status: 500 });
  }
}

// DELETE = supprimer une tâche
export async function DELETE(request: Request) {
  try {
    const url = new URL(request.url);
    const id = url.pathname.split('/').pop() || '';

    await prisma.task.delete({
      where: { id }
    });

    return NextResponse.json({ message: 'Tâche supprimée' });

  } catch (error) {
    console.error('Failed to delete task:', error);
    return NextResponse.json({ error: 'Erreur suppression' }, { status: 500 });
  }
}
