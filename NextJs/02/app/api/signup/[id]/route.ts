import { prisma } from "../../../../lib/db.ts";
import { NextRequest, NextResponse } from "next/server";

type params = { params: Promise<{ id: string }> };

export async function GET(req: NextRequest, context: params) {
  try {
    const { id } = await context.params;
    const userId = Number(id);
    if (!Number.isInteger(userId) || userId <= 0) {
      return NextResponse.json({
        success: false,
        msg: "id not found",
        status: 400,
      });
    }
    const getUser = await prisma.userInfo.findUnique({
      where: { id: userId },
    });

    if (!getUser) {
      return NextResponse.json({
        success: false,
        msg: "user not found",
        status: 400,
      });
    }
    console.log(getUser);
    return NextResponse.json({ success: true, data: getUser, status: 200 });
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: `something went wrong-${error}`,
      status: 400,
    });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { id, name, email } = await req.json();
    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: `id is not mentioned`,
        },
        { status: 400 },
      );
    }
    const dbQuery = await prisma.userInfo.findUnique({ where: { id: id } });
    if (dbQuery) {
      return NextResponse.json(
        {
          success: false,
          error: `given id already exists in DB`,
        },
        { status: 400 },
      );
    }

    if (!name || !email) {
      return NextResponse.json(
        {
          success: false,
          error: `name or email is required`,
        },
        { status: 400 },
      );
    }

    const postUser = await prisma.userInfo.create({
      data: { id, name, email },
    });

    return NextResponse.json(
      {
        success: true,
        data: postUser,
      },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: `something went wrong-${error}`,
      },
      { status: 400 },
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { id, name, email } = await req.json();

    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: `id is not mentioned`,
        },
        { status: 400 },
      );
    }

    const findUser = await prisma.userInfo.findUnique({ where: { id: id } });

    if (!findUser) {
      return NextResponse.json(
        {
          success: false,
          error: `given id does not exists in DB`,
        },
        { status: 400 },
      );
    }

    if (!name && !email) {
      return NextResponse.json(
        {
          success: false,
          error: `name or email is required`,
        },
        { status: 400 },
      );
    }
    const updateUserInfo = await prisma.userInfo.update({
      where: { id: id },
      data: { name, email },
    });
    return NextResponse.json(
      {
        success: true,
        data: updateUserInfo,
      },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: `something went wrong-${error}`,
      },
      { status: 400 },
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json(
        {
          success: false,
          error: `id is not mentioned`,
        },
        { status: 400 },
      );
    }

    const findId = await prisma.userInfo.findUnique({ where: { id: id } });
    if (!findId) {
      return NextResponse.json(
        {
          success: false,
          error: `given id does not exists in DB`,
        },
        { status: 400 },
      );
    }

    await prisma.userInfo.delete({ where: { id: id } });

    return NextResponse.json(
      {
        success: true,
        msg: "User deleted successfully!",
      },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: `something went wrong-${error}`,
      },
      { status: 400 },
    );
  }
}
