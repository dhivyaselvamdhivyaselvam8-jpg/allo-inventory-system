import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const product = await prisma.product.findUnique({
      where: {
        id: body.productId,
      },
    });

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    if (product.quantity < body.quantity) {
      return NextResponse.json(
        { error: "Not enough stock" },
        { status: 409 }
      );
    }

    await prisma.product.update({
      where: {
        id: body.productId,
      },
      data: {
        quantity: {
          decrement: body.quantity,
        },
      },
    });

    const reservation =
      await prisma.reservation.create({
        data: {
          productId: body.productId,
          quantity: body.quantity,
          status: "pending",
          expiresAt: new Date(
            Date.now() + 10 * 60 * 1000
          ),
        },
      });

    return NextResponse.json(
      reservation
    );

  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong" },
      { status: 500 }
    );
  }
}