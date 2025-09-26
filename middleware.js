import { NextResponse } from "next/server";

function isValidMongoId(id) {
  return /^[a-f\d]{24}$/i.test(id);
}

export function middleware(request) {
  const url = request.nextUrl;
  const pathname = url.pathname;

  const adminToken = request.cookies.get("admin_refresh_Token");
  const teacherToken = request.cookies.get("teacher_refresh_Token");
  const studentToken = request.cookies.get("student_refresh_Token");

  let role = null;
  if (adminToken) role = "admin";
  else if (teacherToken) role = "teacher";
  else if (studentToken) role = "student";

  if (!role) {
    return NextResponse.redirect(new URL("/Register", url));
  }

  const validPaths = {
    admin: [
      "/dashboard",
      "/students",
      "/teachers",
      "/attendance",
      "/qr-attendance",
      "/calendar",
      "/adminprofile",
      "/reports",
      "/studentprofile",
    ],
    teacher: [
      "/students",
      "/attendance",
      "/qr-attendance",
      "/calendar",
      "/reports",
    ],
    student: ["/studentprofile"],
  };

  const allowedPaths = validPaths[role] || [];

  // 🚨 Force student to always resolve to /studentprofile/:mongoId
  if (role === "student" && pathname.startsWith("/studentprofile")) {
    const parts = pathname.split("/").filter(Boolean); // remove empty entries
    const maybeId = parts[1];

    if (isValidMongoId(maybeId)) {
      return NextResponse.rewrite(
        new URL(`/studentprofile/${maybeId}`, request.url),
      );
    } else if (studentToken) {
      return NextResponse.redirect(new URL("/Register", request.url));
    }
  }

  if (role === "teacher" && pathname.startsWith("/teachers")) {
    const parts = pathname.split("/").filter(Boolean); // remove empty entries
    const maybeId = parts[1];

    if (isValidMongoId(maybeId)) {
      return NextResponse.rewrite(new URL(`/teachers/${maybeId}`, request.url));
    } else if (studentToken) {
      return NextResponse.redirect(new URL("/Register", request.url));
    }
  }

  if (role === "teacher" && pathname.startsWith("/studentprofile")) {
    const parts = pathname.split("/").filter(Boolean); // remove empty entries
    const maybeId = parts[1];

    if (isValidMongoId(maybeId)) {
      return NextResponse.rewrite(
        new URL(`/studentprofile/${maybeId}`, request.url),
      );
    } else if (studentToken) {
      return NextResponse.redirect(new URL("/Register", request.url));
    }
  }

  if (role === "admin" && pathname.startsWith("/studentprofile")) {
    const parts = pathname.split("/").filter(Boolean); // remove empty entries
    const maybeId = parts[1];

    if (isValidMongoId(maybeId)) {
      return NextResponse.rewrite(
        new URL(`/studentprofile/${maybeId}`, request.url),
      );
    } else if (studentToken) {
      return NextResponse.redirect(new URL("/Register", request.url));
    }
  }

  const isAllowed = allowedPaths.some(
    (path) => pathname === path || pathname.startsWith(path + "/"),
  );

  if (!isAllowed) {
    const referer = request.headers.get("referer");
    const fallback = allowedPaths[0] || "/";
    return NextResponse.redirect(new URL(referer || fallback, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|Register).*)"],
};
