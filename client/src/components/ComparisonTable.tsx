import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowUpDown, Check, X, Minus } from "lucide-react";

export interface TableColumn {
  key: string;
  label: string;
  type?: "text" | "number" | "badge" | "boolean" | "rating";
  sortable?: boolean;
  highlight?: boolean;
}

export interface TableRow {
  [key: string]: string | number | boolean | undefined;
}

interface ComparisonTableProps {
  title: React.ReactNode;
  description?: string;
  columns: TableColumn[];
  data: TableRow[];
  highlightColumn?: string;
  className?: string;
}

export default function ComparisonTable({
  title,
  description,
  columns,
  data,
  highlightColumn,
  className = "",
}: ComparisonTableProps) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDir(sortDir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const sortedData = [...data].sort((a, b) => {
    if (!sortKey) return 0;
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    if (aVal === undefined || bVal === undefined) return 0;
    if (typeof aVal === "number" && typeof bVal === "number") {
      return sortDir === "asc" ? aVal - bVal : bVal - aVal;
    }
    return sortDir === "asc"
      ? String(aVal).localeCompare(String(bVal))
      : String(bVal).localeCompare(String(aVal));
  });

  const renderCell = (col: TableColumn, value: string | number | boolean | undefined) => {
    if (value === undefined || value === null) {
      return <Minus className="w-4 h-4 text-muted-foreground" />;
    }
    
    switch (col.type) {
      case "boolean":
        return value ? (
          <Check className="w-4 h-4 text-green-500" />
        ) : (
          <X className="w-4 h-4 text-red-500" />
        );
      case "badge":
        const badgeColor = 
          value === "High" || value === "Best" ? "bg-green-500/20 text-green-300 border-green-500/30" :
          value === "Medium" || value === "Good" ? "bg-yellow-500/20 text-yellow-300 border-yellow-500/30" :
          value === "Low" || value === "Basic" ? "bg-red-500/20 text-red-300 border-red-500/30" :
          "bg-blue-500/20 text-blue-300 border-blue-500/30";
        return <Badge className={badgeColor}>{String(value)}</Badge>;
      case "rating":
        const stars = typeof value === "number" ? value : parseInt(String(value)) || 0;
        return (
          <div className="flex gap-0.5">
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full ${
                  i <= stars ? "bg-yellow-400" : "bg-muted"
                }`}
              />
            ))}
          </div>
        );
      case "number":
        return <span className="font-mono text-sm">{value.toLocaleString()}</span>;
      default:
        return <span className="text-sm">{String(value)}</span>;
    }
  };

  return (
    <Card className={`border-border/50 ${className}`} data-testid="comparison-table">
      <CardHeader className="pb-4">
        <CardTitle className="text-xl">{title}</CardTitle>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border/50">
                {columns.map((col) => (
                  <th
                    key={col.key}
                    className={`text-left py-3 px-3 font-medium text-muted-foreground ${
                      col.highlight ? "bg-primary/5" : ""
                    }`}
                  >
                    {col.sortable ? (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-auto p-0 hover:bg-transparent"
                        onClick={() => handleSort(col.key)}
                        data-testid={`sort-${col.key}`}
                      >
                        {col.label}
                        <ArrowUpDown className="w-3 h-3 ml-1" />
                      </Button>
                    ) : (
                      col.label
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sortedData.map((row, idx) => (
                <tr
                  key={idx}
                  className="border-b border-border/30 hover:bg-muted/30 transition-colors"
                  data-testid={`table-row-${idx}`}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={`py-3 px-3 ${
                        col.key === highlightColumn
                          ? "font-medium text-foreground"
                          : ""
                      } ${col.highlight ? "bg-primary/5" : ""}`}
                    >
                      {renderCell(col, row[col.key])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
