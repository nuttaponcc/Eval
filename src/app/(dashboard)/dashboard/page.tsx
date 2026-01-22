import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  BookOpen,
  FlaskConical,
  Users,
  Briefcase,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

const evaluationCategories = [
  {
    title: "ภาระงานสอน",
    description: "การสอน/บรรยาย และการปฏิบัติการ",
    icon: BookOpen,
    href: "/evaluation/teaching",
    color: "bg-blue-500",
  },
  {
    title: "งานวิจัย",
    description: "โครงการวิจัยและผลงานตีพิมพ์",
    icon: FlaskConical,
    href: "/evaluation/research",
    color: "bg-green-500",
  },
  {
    title: "บริการวิชาการ",
    description: "กิจกรรมบริการวิชาการ",
    icon: Users,
    href: "/evaluation/academic-service",
    color: "bg-purple-500",
  },
  {
    title: "งานบริหาร",
    description: "ตำแหน่งบริหารและคณะกรรมการ",
    icon: Briefcase,
    href: "/evaluation/administration",
    color: "bg-orange-500",
  },
  {
    title: "การพัฒนาตนเอง",
    description: "การอบรม สัมมนา และศึกษาดูงาน",
    icon: TrendingUp,
    href: "/evaluation/development",
    color: "bg-pink-500",
  },
];

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold">
          สวัสดี, {session?.user?.name || "ผู้ใช้งาน"}
        </h1>
        <p className="text-muted-foreground">
          ยินดีต้อนรับสู่ระบบประเมินผลบุคลากร
        </p>
      </div>

      {/* Status Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">สถานะการประเมิน</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                กำลังดำเนินการ
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              ภาคเรียนที่ 1/2567
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">รายการที่บันทึกแล้ว</CardTitle>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">0</div>
            <p className="text-xs text-muted-foreground mt-1">
              รายการทั้งหมด
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">รายการที่รอดำเนินการ</CardTitle>
            <AlertCircle className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">5</div>
            <p className="text-xs text-muted-foreground mt-1">
              หมวดหมู่ที่ยังไม่ได้กรอก
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Evaluation Categories */}
      <div>
        <h2 className="text-lg font-semibold mb-4">หมวดหมู่การประเมิน</h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {evaluationCategories.map((category) => (
            <a key={category.title} href={category.href}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
                <CardHeader className="flex flex-row items-start gap-4">
                  <div className={`p-2 rounded-lg ${category.color}`}>
                    <category.icon className="h-5 w-5 text-white" />
                  </div>
                  <div className="space-y-1">
                    <CardTitle className="text-base">{category.title}</CardTitle>
                    <CardDescription>{category.description}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">รายการที่บันทึก</span>
                    <Badge variant="secondary">0</Badge>
                  </div>
                </CardContent>
              </Card>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
