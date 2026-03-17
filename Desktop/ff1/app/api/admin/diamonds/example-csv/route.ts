import { NextResponse } from "next/server";

export async function GET() {
  const headers = [
    "sku",
    "title",
    "type",
    "category",
    "tags",
    "shape",
    "carat",
    "cut",
    "color",
    "clarity",
    "polish",
    "symmetry",
    "fluorescence",
    "lab",
    "certificate_number",
    "price",
    "is_available",
    "is_featured",
    "is_bead",
    "carat_max",
    "price_max"
  ].join(",");

  const exampleRow = [
    "DIA-001",
    '"Example 1.0ct Round Diamond"',
    "natural",
    '"engagement,anniversary"',
    '"certified,rare"',
    "round",
    "1.00",
    "Excellent",
    "D",
    "IF",
    "Excellent",
    "Excellent",
    "None",
    "GIA",
    "12345678",
    "8500",
    "true",
    "false",
    "false",
    "",
    ""
  ].join(",");

  const csvContent = `${headers}\n${exampleRow}`;

  return new NextResponse(csvContent, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": "attachment; filename=diamond_import_example.csv",
    },
  });
}
