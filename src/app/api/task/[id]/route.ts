import { NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// mettre à jour une tâche

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { completed, title } = await request.json()
    const task = await prisma.task.update({
      where: { id: params.id },
      data: { completed, title }
    })
    return NextResponse.json(task)
  } catch (error) {
    console.error('Failed to update task:', error);
    // Si une erreur se produit, renvoyer une réponse d'erreur
    return NextResponse.json({ error: 'Erreur mise à jour' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.task.delete({
      where: { id: params.id }
    })
    return NextResponse.json({ message: 'Tâche supprimée' })
  } catch (error) {
    console.error('Failed to delete task:', error);
    // Si une erreur se produit, renvoyer une réponse d'erreur
    return NextResponse.json({ error: 'Erreur suppression' }, { status: 500 })
  }
}