import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
  const products =
    await prisma.product.findMany();

  return NextResponse.json(products);
}

export async function POST(req: Request) {
  const body = await req.json();

  const product =
    await prisma.product.create({
      data: {
        name: body.name,
        quantity: Number(body.quantity),
      },
    });

  return NextResponse.json(product);
}

export async function PUT(req: Request) {
  const body = await req.json();

  const updatedProduct =
    await prisma.product.update({
      where: {
        id: body.id,
      },
      data: {
        name: body.name,
      },
    });

  return NextResponse.json(
    updatedProduct
  );
}

export async function DELETE(req: Request) {
  const body = await req.json();

  await prisma.product.delete({
    where: {
      id: body.id,
    },
  });

  return NextResponse.json({
    message: "Deleted",
  });
}