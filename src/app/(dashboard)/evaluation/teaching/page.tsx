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
import { Plus, Pencil, Trash2, BookOpen } from "lucide-react";
import { toast } from "sonner";

interface TeachingRecord {
  id: string;
  courseCode: string;
  courseName: string;
  section: string;
  lectureHours: number;
  labHours: number;
  studentCount: number;
  level: string;
  creditHours: number;
  calculatedLoad: number;
}

// Sample data - will be replaced with actual API calls
const sampleData: TeachingRecord[] = [];

export default function TeachingEvaluationPage() {
  const [records, setRecords] = useState<TeachingRecord[]>(sampleData);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<TeachingRecord | null>(null);

  const [formData, setFormData] = useState({
    courseCode: "",
    courseName: "",
    section: "",
    lectureHours: 0,
    labHours: 0,
    studentCount: 0,
    level: "UNDERGRADUATE",
    creditHours: 3,
  });

  const resetForm = () => {
    setFormData({
      courseCode: "",
      courseName: "",
      section: "",
      lectureHours: 0,
      labHours: 0,
      studentCount: 0,
      level: "UNDERGRADUATE",
      creditHours: 3,
    });
    setEditingRecord(null);
  };

  const handleOpenDialog = (record?: TeachingRecord) => {
    if (record) {
      setEditingRecord(record);
      setFormData({
        courseCode: record.courseCode,
        courseName: record.courseName,
        section: record.section,
        lectureHours: record.lectureHours,
        labHours: record.labHours,
        studentCount: record.studentCount,
        level: record.level,
        creditHours: record.creditHours,
      });
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const calculateLoad = () => {
    // Simple calculation - can be customized based on requirements
    return formData.lectureHours + (formData.labHours * 0.5);
  };

  const handleSubmit = () => {
    const calculatedLoad = calculateLoad();

    if (editingRecord) {
      setRecords(records.map(r =>
        r.id === editingRecord.id
          ? { ...r, ...formData, calculatedLoad }
          : r
      ));
      toast.success("แก้ไขข้อมูลเรียบร้อยแล้ว");
    } else {
      const newRecord: TeachingRecord = {
        id: Date.now().toString(),
        ...formData,
        calculatedLoad,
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
    switch (level) {
      case "UNDERGRADUATE": return "ปริญญาตรี";
      case "GRADUATE_MASTER": return "ปริญญาโท";
      case "GRADUATE_PHD": return "ปริญญาเอก";
      default: return level;
    }
  };

  const totalLoad = records.reduce((sum, r) => sum + r.calculatedLoad, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-blue-500">
            <BookOpen className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">ภาระงานสอน</h1>
            <p className="text-muted-foreground">บันทึกข้อมูลการสอนและภาระงานสอน</p>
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
                กรอกข้อมูลรายวิชาที่สอนในภาคเรียนนี้
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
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
                  <Label htmlFor="lectureHours">ชั่วโมงบรรยาย/สัปดาห์</Label>
                  <Input
                    id="lectureHours"
                    type="number"
                    min="0"
                    value={formData.lectureHours}
                    onChange={(e) => setFormData({ ...formData, lectureHours: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="labHours">ชั่วโมงปฏิบัติ/สัปดาห์</Label>
                  <Input
                    id="labHours"
                    type="number"
                    min="0"
                    value={formData.labHours}
                    onChange={(e) => setFormData({ ...formData, labHours: Number(e.target.value) })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="creditHours">หน่วยกิต</Label>
                  <Input
                    id="creditHours"
                    type="number"
                    min="1"
                    value={formData.creditHours}
                    onChange={(e) => setFormData({ ...formData, creditHours: Number(e.target.value) })}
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
                  <Label htmlFor="level">ระดับการศึกษา</Label>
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

      {/* Summary Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">สรุปภาระงานสอน</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">จำนวนรายวิชา</p>
              <p className="text-2xl font-bold">{records.length}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">ภาระงานรวม</p>
              <p className="text-2xl font-bold">{totalLoad.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">สถานะ</p>
              <Badge variant="outline" className="mt-1">
                {records.length > 0 ? "มีข้อมูล" : "ยังไม่มีข้อมูล"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Data Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">รายการรายวิชาที่สอน</CardTitle>
          <CardDescription>รายการรายวิชาทั้งหมดในภาคเรียนปัจจุบัน</CardDescription>
        </CardHeader>
        <CardContent>
          {records.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <BookOpen className="h-12 w-12 mx-auto mb-4 opacity-50" />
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
                  <TableHead className="text-center">บรรยาย</TableHead>
                  <TableHead className="text-center">ปฏิบัติ</TableHead>
                  <TableHead className="text-center">นักศึกษา</TableHead>
                  <TableHead className="text-center">ภาระงาน</TableHead>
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
                    <TableCell className="text-center">{record.lectureHours}</TableCell>
                    <TableCell className="text-center">{record.labHours}</TableCell>
                    <TableCell className="text-center">{record.studentCount}</TableCell>
                    <TableCell className="text-center font-medium">{record.calculatedLoad.toFixed(2)}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleOpenDialog(record)}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleDelete(record.id)}
                        >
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
