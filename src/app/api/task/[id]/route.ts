import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// PUT = mettre à jour une tâche
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { completed, title } = await request.json();

    const tasks = await prisma.task.update({
      where: { id: params.id }, // id est une string
      data: { completed, title }
    });

    return NextResponse.json(tasks);

  } catch (error) {
    console.error('Failed to update task:', error);
    return NextResponse.json({ error: 'Erreur lors de la mise à jour de la tâche' }, { status: 500 });
  }
}

// DELETE = supprimer une tâche
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.task.delete({
      where: { id: params.id } // pas besoin de Number()
    });

    return NextResponse.json({ message: 'Tâche supprimée' });

  } catch (error) {
    console.error('Failed to delete task:', error);
    return NextResponse.json({ error: 'Erreur suppression' }, { status: 500 });
  }
}
