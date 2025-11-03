import { NextResponse } from "next/server";
import { roll2d6 } from "@/game/engine/rolls";
import { getMoveResult } from "@/game/engine/moves";

export async function POST(req: Request) {
  const { move, stat } = await req.json();
  
  const roll = roll2d6();
  const result = getMoveResult(roll, stat);

  return NextResponse.json({
    move,
    roll,
    total: roll + stat,
    result
  });
}
