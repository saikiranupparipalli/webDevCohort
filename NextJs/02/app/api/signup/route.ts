import { prisma } from "../../../lib/db.ts";
import { NextResponse, NextRequest } from "next/server";

export async function GET() {
  try {
    const res = await prisma.userInfo.findMany();

    return Response.json({ success: true, data: res }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ success: false, error: error }, { status: 400 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const { name, email } = await req.json();
    if (!name || !email) {
      return NextResponse.json({
        success: false,
        msg: "name or email is required!",
        status: 400,
      });
    }
    const userInfo = await prisma.userInfo.create({ data: { name, email } });
    return NextResponse.json({
      success: true,
      data: userInfo,
      status: 200,
    });
  } catch (error) {
    return NextResponse.json({ success: false, error: error, status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const { name, email, id } = await req.json();

    if (!id) {
      return NextResponse.json({
        success: false,
        msg: "id is missing",
        status: 401,
      });
    }

    const updateuserInfo = await prisma.userInfo.update({
      where: { id: id },
      data: { email, name },
    });
    return NextResponse.json(
      { success: true, data: updateuserInfo },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error,
      status: 400,
    });
  }
}

// async function PUT(req: NextRequest) {
//   try {
//     const { name, email, id } = await req.json();

//     if (!id) {
//       return NextResponse.json({
//         success: true,
//         msg: "id is missing",
//         status: 201,
//       });
//     }

//     const replaceUserInfo = await prisma.userInfo.replace({
//       where: { id: id },
//       data: { name, email },
//     });

//     return replaceUserInfo;
//   } catch (error) {
//     return NextResponse.json({
//       success: false,
//       error: error,
//       status: 400,
//     });
//   }
// }

export async function DELETE(req: NextRequest) {
  try {
    const { id } = await req.json();
    if (!id) {
      return NextResponse.json({
        success: true,
        msg: "id is missing",
        status: 201,
      });
    }

    const delUserInfo = await prisma.userInfo.delete({ where: { id: id } });
    return NextResponse.json(
      { success: true, data: delUserInfo },
      { status: 200 },
    );
  } catch (error) {
    return NextResponse.json({
      success: false,
      error: error,
      status: 400,
    });
  }
}
