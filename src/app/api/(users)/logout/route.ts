import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";

export  async function GET(request: NextRequest){
    try {
          const store = await cookies();
    const hadToken = !!store.get("token");

    // Either mutate the request cookie store (allowed in route handlers)…
    store.delete("token");

    // …and/or make sure the response also clears it on the client:
    const res = NextResponse.json(
      { success: true, message: "Logged out successfully" },
      { status: 200 }
    );
    //    const removeCookies =  request.cookies.delete("token")
    //    if(!removeCookies){
    //     return NextResponse.json({success: false, message: "Error to remove cookies"}, {status: 500})
    //    }
    //    return NextResponse.json({success: true, message: "Logout Successfully...."})
    return res
    } catch (error) {
        return NextResponse.json({success: false, message: "Problem to LOgot User"}, {status: 501})
    }
}