"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Trash2, ClipboardList, Clock } from "lucide-react";
import { toast } from "sonner";

interface CourseRecord {
  id: string;
  courseCode: string;
  courseName: string;
  section: string;
  credits: number;
  lectureCredits: number;
  labCredits: number;
  studentCount: number;
  level: string;
  dayOfWeek: string;
  startTime: string;
  endTime: string;
  room: string;
}

export default function CoursesPage() {
  const [records, setRecords] = useState<CourseRecord[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<CourseRecord | null>(null);

  const [formData, setFormData] = useState({
    courseCode: "",
    courseName: "",
    section: "",
    credits: 3,
    lectureCredits: 3,
    labCredits: 0,
    studentCount: 0,
    level: "UNDERGRADUATE",
    dayOfWeek: "",
    startTime: "",
    endTime: "",
    room: "",
  });

  const resetForm = () => {
    setFormData({
      courseCode: "",
      courseName: "",
      section: "",
      credits: 3,
      lectureCredits: 3,
      labCredits: 0,
      studentCount: 0,
      level: "UNDERGRADUATE",
      dayOfWeek: "",
      startTime: "",
      endTime: "",
      room: "",
    });
    setEditingRecord(null);
  };

  const handleOpenDialog = (record?: CourseRecord) => {
    if (record) {
      setEditingRecord(record);
      setFormData({
        courseCode: record.courseCode,
        courseName: record.courseName,
        section: record.section,
        credits: record.credits,
        lectureCredits: record.lectureCredits,
        labCredits: record.labCredits,
        studentCount: record.studentCount,
        level: record.level,
        dayOfWeek: record.dayOfWeek,
        startTime: record.startTime,
        endTime: record.endTime,
        room: record.room,
      });
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const handleSubmit = () => {
    if (editingRecord) {
      setRecords(records.map(r =>
        r.id === editingRecord.id ? { ...r, ...formData } : r
      ));
      toast.success("แก้ไขข้อมูลเรียบร้อยแล้ว");
    } else {
      const newRecord: CourseRecord = {
        id: Date.now().toString(),
        ...formData,
      };
      setRecords([...records, newRecord]);
      toast.success("เพิ่มข้อมูลเรียบร้อยแล้ว");
    }

    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    setRecords(records.filter(r => r.id !== id));
    toast.success("ลบข้อมูลเรียบร้อยแล้ว");
  };

  const getLevelText = (level: string) => {
    const levels: Record<string, string> = {
      UNDERGRADUATE: "ปริญญาตรี",
      GRADUATE_MASTER: "ปริญญาโท",
      GRADUATE_PHD: "ปริญญาเอก",
    };
    return levels[level] || level;
  };

  const getDayText = (day: string) => {
    const days: Record<string, string> = {
      MON: "จันทร์",
      TUE: "อังคาร",
      WED: "พุธ",
      THU: "พฤหัสบดี",
      FRI: "ศุกร์",
      SAT: "เสาร์",
      SUN: "อาทิตย์",
    };
    return days[day] || day;
  };

  const totalCredits = records.reduce((sum, r) => sum + r.credits, 0);
  const totalStudents = records.reduce((sum, r) => sum + r.studentCount, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-indigo-500">
            <ClipboardList className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">รายวิชาที่สอน</h1>
            <p className="text-muted-foreground">จัดการรายวิชาและตารางสอน</p>
          </div>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              เพิ่มรายวิชา
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingRecord ? "แก้ไขข้อมูลรายวิชา" : "เพิ่มรายวิชาใหม่"}
              </DialogTitle>
              <DialogDescription>
                กรอกข้อมูลรายวิชาที่รับผิดชอบ
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="courseCode">รหัสวิชา</Label>
                  <Input
                    id="courseCode"
                    placeholder="เช่น CS101"
                    value={formData.courseCode}
                    onChange={(e) => setFormData({ ...formData, courseCode: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="section">กลุ่มเรียน</Label>
                  <Input
                    id="section"
                    placeholder="เช่น 1"
                    value={formData.section}
                    onChange={(e) => setFormData({ ...formData, section: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="courseName">ชื่อวิชา</Label>
                <Input
                  id="courseName"
                  placeholder="ชื่อรายวิชา"
                  value={formData.courseName}
                  onChange={(e) => setFormData({ ...formData, courseName: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="credits">หน่วยกิต</Label>
                  <Input
                    id="credits"
                    type="number"
                    min="1"
                    value={formData.credits}
                    onChange={(e) => setFormData({ ...formData, credits: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lectureCredits">หน่วยกิตบรรยาย</Label>
                  <Input
                    id="lectureCredits"
                    type="number"
                    min="0"
                    value={formData.lectureCredits}
                    onChange={(e) => setFormData({ ...formData, lectureCredits: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="labCredits">หน่วยกิตปฏิบัติ</Label>
                  <Input
                    id="labCredits"
                    type="number"
                    min="0"
                    value={formData.labCredits}
                    onChange={(e) => setFormData({ ...formData, labCredits: Number(e.target.value) })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="studentCount">จำนวนนักศึกษา</Label>
                  <Input
                    id="studentCount"
                    type="number"
                    min="0"
                    value={formData.studentCount}
                    onChange={(e) => setFormData({ ...formData, studentCount: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>ระดับการศึกษา</Label>
                  <Select
                    value={formData.level}
                    onValueChange={(value) => setFormData({ ...formData, level: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UNDERGRADUATE">ปริญญาตรี</SelectItem>
                      <SelectItem value="GRADUATE_MASTER">ปริญญาโท</SelectItem>
                      <SelectItem value="GRADUATE_PHD">ปริญญาเอก</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-4">
                <div className="space-y-2">
                  <Label>วัน</Label>
                  <Select
                    value={formData.dayOfWeek}
                    onValueChange={(value) => setFormData({ ...formData, dayOfWeek: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="เลือกวัน" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MON">จันทร์</SelectItem>
                      <SelectItem value="TUE">อังคาร</SelectItem>
                      <SelectItem value="WED">พุธ</SelectItem>
                      <SelectItem value="THU">พฤหัสบดี</SelectItem>
                      <SelectItem value="FRI">ศุกร์</SelectItem>
                      <SelectItem value="SAT">เสาร์</SelectItem>
                      <SelectItem value="SUN">อาทิตย์</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="startTime">เวลาเริ่ม</Label>
                  <Input
                    id="startTime"
                    type="time"
                    value={formData.startTime}
                    onChange={(e) => setFormData({ ...formData, startTime: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endTime">เวลาสิ้นสุด</Label>
                  <Input
                    id="endTime"
                    type="time"
                    value={formData.endTime}
                    onChange={(e) => setFormData({ ...formData, endTime: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="room">ห้องเรียน</Label>
                  <Input
                    id="room"
                    placeholder="ห้อง"
                    value={formData.room}
                    onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                ยกเลิก
              </Button>
              <Button onClick={handleSubmit}>
                {editingRecord ? "บันทึกการแก้ไข" : "เพิ่มรายวิชา"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">จำนวนรายวิชา</CardTitle>
            <ClipboardList className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{records.length}</div>
            <p className="text-xs text-muted-foreground">รายวิชาทั้งหมด</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">หน่วยกิตรวม</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCredits}</div>
            <p className="text-xs text-muted-foreground">หน่วยกิต</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">นักศึกษารวม</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalStudents}</div>
            <p className="text-xs text-muted-foreground">คน</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">รายการรายวิชา</CardTitle>
          <CardDescription>รายวิชาที่รับผิดชอบในภาคเรียนปัจจุบัน</CardDescription>
        </CardHeader>
        <CardContent>
          {records.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <ClipboardList className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>ยังไม่มีข้อมูลรายวิชา</p>
              <p className="text-sm">คลิก "เพิ่มรายวิชา" เพื่อเริ่มบันทึกข้อมูล</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>รหัสวิชา</TableHead>
                  <TableHead>ชื่อวิชา</TableHead>
                  <TableHead className="text-center">กลุ่ม</TableHead>
                  <TableHead className="text-center">ระดับ</TableHead>
                  <TableHead className="text-center">หน่วยกิต</TableHead>
                  <TableHead className="text-center">นักศึกษา</TableHead>
                  <TableHead className="text-center">ตารางสอน</TableHead>
                  <TableHead className="text-right">จัดการ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">{record.courseCode}</TableCell>
                    <TableCell>{record.courseName}</TableCell>
                    <TableCell className="text-center">{record.section}</TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary">{getLevelText(record.level)}</Badge>
                    </TableCell>
                    <TableCell className="text-center">{record.credits}</TableCell>
                    <TableCell className="text-center">{record.studentCount}</TableCell>
                    <TableCell className="text-center text-sm">
                      {record.dayOfWeek && record.startTime && (
                        <span>
                          {getDayText(record.dayOfWeek)} {record.startTime}-{record.endTime}
                          {record.room && ` (${record.room})`}
                        </span>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(record)}>
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" onClick={() => handleDelete(record.id)}>
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
