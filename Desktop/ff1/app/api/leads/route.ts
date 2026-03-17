import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const dataFilePath = path.join(process.cwd(), "data", "diamond_leads.json");

export async function POST(req: Request) {
  try {
    const data = await req.json();
    
    const newLead = {
      lead_id: `lead_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
      created_at: new Date().toISOString(),
      ...data
    };

    let leads = [];
    if (fs.existsSync(dataFilePath)) {
      const fileContent = fs.readFileSync(dataFilePath, "utf8");
      if (fileContent) {
          leads = JSON.parse(fileContent);
      }
    } else {
        // Ensure data directory exists
        const dataDir = path.join(process.cwd(), "data");
        if (!fs.existsSync(dataDir)) {
            fs.mkdirSync(dataDir, { recursive: true });
        }
    }

    leads.push(newLead);
    
    fs.writeFileSync(dataFilePath, JSON.stringify(leads, null, 2));

    return NextResponse.json({ success: true, lead_id: newLead.lead_id }, { status: 201 });
  } catch (error) {
    console.error("Error saving lead:", error);
    return NextResponse.json({ success: false, error: "Failed to save lead" }, { status: 500 });
  }
}
