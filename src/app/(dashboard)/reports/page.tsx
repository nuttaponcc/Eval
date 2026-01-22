"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  FileBarChart,
  BookOpen,
  FlaskConical,
  Users,
  Briefcase,
  TrendingUp,
  Download,
  Printer,
} from "lucide-react";

const evaluationData = [
  {
    category: "ภาระงานสอน",
    icon: BookOpen,
    color: "bg-blue-500",
    score: 0,
    maxScore: 40,
    weight: 40,
    items: 0,
  },
  {
    category: "งานวิจัย",
    icon: FlaskConical,
    color: "bg-green-500",
    score: 0,
    maxScore: 30,
    weight: 30,
    items: 0,
  },
  {
    category: "บริการวิชาการ",
    icon: Users,
    color: "bg-purple-500",
    score: 0,
    maxScore: 10,
    weight: 10,
    items: 0,
  },
  {
    category: "งานบริหาร",
    icon: Briefcase,
    color: "bg-orange-500",
    score: 0,
    maxScore: 10,
    weight: 10,
    items: 0,
  },
  {
    category: "การพัฒนาตนเอง",
    icon: TrendingUp,
    color: "bg-pink-500",
    score: 0,
    maxScore: 10,
    weight: 10,
    items: 0,
  },
];

export default function ReportsPage() {
  const totalScore = evaluationData.reduce((sum, item) => sum + item.score, 0);
  const totalMaxScore = evaluationData.reduce((sum, item) => sum + item.maxScore, 0);
  const totalItems = evaluationData.reduce((sum, item) => sum + item.items, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-cyan-500">
            <FileBarChart className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">สรุปผลการประเมิน</h1>
            <p className="text-muted-foreground">ภาคเรียนที่ 1/2567</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Printer className="mr-2 h-4 w-4" />
            พิมพ์
          </Button>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            ดาวน์โหลด PDF
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              คะแนนรวม
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalScore}</div>
            <p className="text-sm text-muted-foreground">จาก {totalMaxScore} คะแนน</p>
            <Progress value={(totalScore / totalMaxScore) * 100} className="mt-2" />
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              รายการที่บันทึก
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{totalItems}</div>
            <p className="text-sm text-muted-foreground">รายการทั้งหมด</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              สถานะการกรอก
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Badge variant="outline" className="text-yellow-600 border-yellow-300 bg-yellow-50">
              รอดำเนินการ
            </Badge>
            <p className="text-sm text-muted-foreground mt-2">ยังไม่ครบทุกหมวด</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              ระดับผลการประเมิน
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">-</div>
            <p className="text-sm text-muted-foreground">รอการคำนวณ</p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Report */}
      <Tabs defaultValue="summary" className="space-y-4">
        <TabsList>
          <TabsTrigger value="summary">สรุปภาพรวม</TabsTrigger>
          <TabsTrigger value="details">รายละเอียด</TabsTrigger>
        </TabsList>

        <TabsContent value="summary" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">คะแนนตามหมวดหมู่</CardTitle>
              <CardDescription>
                สรุปคะแนนและน้ำหนักของแต่ละหมวดหมู่การประเมิน
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {evaluationData.map((item) => (
                  <div key={item.category} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${item.color}`}>
                          <item.icon className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <p className="font-medium">{item.category}</p>
                          <p className="text-sm text-muted-foreground">
                            น้ำหนัก {item.weight}% | {item.items} รายการ
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold">
                          {item.score} / {item.maxScore}
                        </p>
                        <p className="text-sm text-muted-foreground">คะแนน</p>
                      </div>
                    </div>
                    <Progress
                      value={item.maxScore > 0 ? (item.score / item.maxScore) * 100 : 0}
                      className="h-2"
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="details" className="space-y-4">
          {evaluationData.map((item) => (
            <Card key={item.category}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${item.color}`}>
                    <item.icon className="h-4 w-4 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{item.category}</CardTitle>
                    <CardDescription>
                      น้ำหนัก {item.weight}% | คะแนน {item.score}/{item.maxScore}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {item.items === 0 ? (
                  <div className="text-center py-6 text-muted-foreground">
                    <p>ยังไม่มีข้อมูลในหมวดหมู่นี้</p>
                    <Button variant="link" className="mt-2">
                      เพิ่มข้อมูล
                    </Button>
                  </div>
                ) : (
                  <div className="text-sm text-muted-foreground">
                    มีข้อมูล {item.items} รายการ
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}
