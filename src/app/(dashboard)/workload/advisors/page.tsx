"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Trash2, GraduationCap, Users } from "lucide-react";
import { toast } from "sonner";

interface AdvisorRecord {
  id: string;
  studentId: string;
  studentName: string;
  advisorType: string;
  level: string;
  projectTitle: string;
  role: string;
  status: string;
}

export default function AdvisorsPage() {
  const [records, setRecords] = useState<AdvisorRecord[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<AdvisorRecord | null>(null);

  const [formData, setFormData] = useState({
    studentId: "",
    studentName: "",
    advisorType: "ACADEMIC",
    level: "UNDERGRADUATE",
    projectTitle: "",
    role: "MAIN",
    status: "IN_PROGRESS",
  });

  const resetForm = () => {
    setFormData({
      studentId: "",
      studentName: "",
      advisorType: "ACADEMIC",
      level: "UNDERGRADUATE",
      projectTitle: "",
      role: "MAIN",
      status: "IN_PROGRESS",
    });
    setEditingRecord(null);
  };

  const handleOpenDialog = (record?: AdvisorRecord) => {
    if (record) {
      setEditingRecord(record);
      setFormData({
        studentId: record.studentId,
        studentName: record.studentName,
        advisorType: record.advisorType,
        level: record.level,
        projectTitle: record.projectTitle,
        role: record.role,
        status: record.status,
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
      const newRecord: AdvisorRecord = {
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

  const getAdvisorTypeText = (type: string) => {
    const types: Record<string, string> = {
      ACADEMIC: "ที่ปรึกษาวิชาการ",
      ACTIVITY: "ที่ปรึกษากิจกรรม",
      THESIS: "ที่ปรึกษาวิทยานิพนธ์",
      IS: "ที่ปรึกษา IS",
      PROJECT: "ที่ปรึกษาโครงงาน",
      INTERNSHIP: "ที่ปรึกษาฝึกงาน",
    };
    return types[type] || type;
  };

  const getLevelText = (level: string) => {
    const levels: Record<string, string> = {
      UNDERGRADUATE: "ปริญญาตรี",
      GRADUATE_MASTER: "ปริญญาโท",
      GRADUATE_PHD: "ปริญญาเอก",
    };
    return levels[level] || level;
  };

  const getRoleText = (role: string) => {
    const roles: Record<string, string> = {
      MAIN: "ที่ปรึกษาหลัก",
      CO_ADVISOR: "ที่ปรึกษาร่วม",
    };
    return roles[role] || role;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "IN_PROGRESS":
        return <Badge className="bg-blue-500">กำลังดำเนินการ</Badge>;
      case "COMPLETED":
        return <Badge className="bg-green-500">เสร็จสิ้น</Badge>;
      case "DROPPED":
        return <Badge variant="destructive">ยกเลิก</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const inProgressCount = records.filter(r => r.status === "IN_PROGRESS").length;
  const completedCount = records.filter(r => r.status === "COMPLETED").length;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-teal-500">
            <GraduationCap className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">งานที่ปรึกษา</h1>
            <p className="text-muted-foreground">จัดการนักศึกษาที่อยู่ในความดูแล</p>
          </div>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              เพิ่มนักศึกษา
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingRecord ? "แก้ไขข้อมูลนักศึกษา" : "เพิ่มนักศึกษาในความดูแล"}
              </DialogTitle>
              <DialogDescription>
                กรอกข้อมูลนักศึกษาที่รับเป็นที่ปรึกษา
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="studentId">รหัสนักศึกษา</Label>
                  <Input
                    id="studentId"
                    placeholder="เช่น 64012345"
                    value={formData.studentId}
                    onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="studentName">ชื่อ-นามสกุล</Label>
                  <Input
                    id="studentName"
                    placeholder="ชื่อนักศึกษา"
                    value={formData.studentName}
                    onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>ประเภทที่ปรึกษา</Label>
                  <Select
                    value={formData.advisorType}
                    onValueChange={(value) => setFormData({ ...formData, advisorType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ACADEMIC">ที่ปรึกษาวิชาการ</SelectItem>
                      <SelectItem value="ACTIVITY">ที่ปรึกษากิจกรรม</SelectItem>
                      <SelectItem value="THESIS">ที่ปรึกษาวิทยานิพนธ์</SelectItem>
                      <SelectItem value="IS">ที่ปรึกษา IS</SelectItem>
                      <SelectItem value="PROJECT">ที่ปรึกษาโครงงาน</SelectItem>
                      <SelectItem value="INTERNSHIP">ที่ปรึกษาฝึกงาน</SelectItem>
                    </SelectContent>
                  </Select>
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

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>บทบาท</Label>
                  <Select
                    value={formData.role}
                    onValueChange={(value) => setFormData({ ...formData, role: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MAIN">ที่ปรึกษาหลัก</SelectItem>
                      <SelectItem value="CO_ADVISOR">ที่ปรึกษาร่วม</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>สถานะ</Label>
                  <Select
                    value={formData.status}
                    onValueChange={(value) => setFormData({ ...formData, status: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="IN_PROGRESS">กำลังดำเนินการ</SelectItem>
                      <SelectItem value="COMPLETED">เสร็จสิ้น</SelectItem>
                      <SelectItem value="DROPPED">ยกเลิก</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="projectTitle">ชื่อโครงงาน/วิทยานิพนธ์</Label>
                <Textarea
                  id="projectTitle"
                  placeholder="ชื่อโครงงานหรือวิทยานิพนธ์ (ถ้ามี)"
                  value={formData.projectTitle}
                  onChange={(e) => setFormData({ ...formData, projectTitle: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                ยกเลิก
              </Button>
              <Button onClick={handleSubmit}>
                {editingRecord ? "บันทึกการแก้ไข" : "เพิ่มนักศึกษา"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">นักศึกษาทั้งหมด</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{records.length}</div>
            <p className="text-xs text-muted-foreground">คน</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">กำลังดำเนินการ</CardTitle>
            <GraduationCap className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inProgressCount}</div>
            <p className="text-xs text-muted-foreground">คน</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium">เสร็จสิ้นแล้ว</CardTitle>
            <GraduationCap className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{completedCount}</div>
            <p className="text-xs text-muted-foreground">คน</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">รายชื่อนักศึกษาในความดูแล</CardTitle>
          <CardDescription>นักศึกษาที่เป็นที่ปรึกษาทั้งหมด</CardDescription>
        </CardHeader>
        <CardContent>
          {records.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <GraduationCap className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>ยังไม่มีข้อมูลนักศึกษา</p>
              <p className="text-sm">คลิก "เพิ่มนักศึกษา" เพื่อเริ่มบันทึกข้อมูล</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>รหัส</TableHead>
                  <TableHead>ชื่อนักศึกษา</TableHead>
                  <TableHead className="text-center">ประเภท</TableHead>
                  <TableHead className="text-center">ระดับ</TableHead>
                  <TableHead className="text-center">บทบาท</TableHead>
                  <TableHead className="text-center">สถานะ</TableHead>
                  <TableHead className="text-right">จัดการ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">{record.studentId}</TableCell>
                    <TableCell>
                      <div>
                        <p>{record.studentName}</p>
                        {record.projectTitle && (
                          <p className="text-sm text-muted-foreground line-clamp-1">
                            {record.projectTitle}
                          </p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline">{getAdvisorTypeText(record.advisorType)}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary">{getLevelText(record.level)}</Badge>
                    </TableCell>
                    <TableCell className="text-center text-sm">{getRoleText(record.role)}</TableCell>
                    <TableCell className="text-center">{getStatusBadge(record.status)}</TableCell>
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
