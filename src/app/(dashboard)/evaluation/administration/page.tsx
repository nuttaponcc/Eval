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
import { Plus, Pencil, Trash2, Briefcase } from "lucide-react";
import { toast } from "sonner";

interface AdminRecord {
  id: string;
  positionTitle: string;
  organization: string;
  level: string;
  responsibilities: string;
  startDate: string;
  endDate: string;
  score: number;
}

export default function AdministrationPage() {
  const [records, setRecords] = useState<AdminRecord[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<AdminRecord | null>(null);

  const [formData, setFormData] = useState({
    positionTitle: "",
    organization: "",
    level: "DEPARTMENT",
    responsibilities: "",
    startDate: "",
    endDate: "",
  });

  const resetForm = () => {
    setFormData({
      positionTitle: "",
      organization: "",
      level: "DEPARTMENT",
      responsibilities: "",
      startDate: "",
      endDate: "",
    });
    setEditingRecord(null);
  };

  const handleOpenDialog = (record?: AdminRecord) => {
    if (record) {
      setEditingRecord(record);
      setFormData({
        positionTitle: record.positionTitle,
        organization: record.organization,
        level: record.level,
        responsibilities: record.responsibilities,
        startDate: record.startDate,
        endDate: record.endDate,
      });
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const calculateScore = () => {
    const scores: Record<string, number> = {
      UNIVERSITY: 20,
      FACULTY: 15,
      DEPARTMENT: 10,
      PROGRAM: 8,
      OTHER: 5,
    };
    return scores[formData.level] || 5;
  };

  const handleSubmit = () => {
    const score = calculateScore();

    if (editingRecord) {
      setRecords(records.map(r =>
        r.id === editingRecord.id ? { ...r, ...formData, score } : r
      ));
      toast.success("แก้ไขข้อมูลเรียบร้อยแล้ว");
    } else {
      const newRecord: AdminRecord = {
        id: Date.now().toString(),
        ...formData,
        score,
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
      UNIVERSITY: "มหาวิทยาลัย",
      FACULTY: "คณะ",
      DEPARTMENT: "ภาควิชา",
      PROGRAM: "หลักสูตร",
      OTHER: "อื่นๆ",
    };
    return levels[level] || level;
  };

  const getLevelBadgeColor = (level: string) => {
    const colors: Record<string, string> = {
      UNIVERSITY: "bg-red-500",
      FACULTY: "bg-orange-500",
      DEPARTMENT: "bg-blue-500",
      PROGRAM: "bg-green-500",
      OTHER: "bg-gray-500",
    };
    return colors[level] || "bg-gray-500";
  };

  const totalScore = records.reduce((sum, r) => sum + r.score, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-orange-500">
            <Briefcase className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">งานบริหาร</h1>
            <p className="text-muted-foreground">บันทึกตำแหน่งบริหารและคณะกรรมการ</p>
          </div>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              เพิ่มตำแหน่ง
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingRecord ? "แก้ไขข้อมูลตำแหน่ง" : "เพิ่มตำแหน่งใหม่"}
              </DialogTitle>
              <DialogDescription>
                กรอกข้อมูลตำแหน่งบริหารหรือคณะกรรมการ
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="positionTitle">ชื่อตำแหน่ง</Label>
                <Input
                  id="positionTitle"
                  placeholder="เช่น หัวหน้าภาควิชา, กรรมการหลักสูตร"
                  value={formData.positionTitle}
                  onChange={(e) => setFormData({ ...formData, positionTitle: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="organization">หน่วยงาน</Label>
                  <Input
                    id="organization"
                    placeholder="ชื่อหน่วยงาน"
                    value={formData.organization}
                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label>ระดับ</Label>
                  <Select
                    value={formData.level}
                    onValueChange={(value) => setFormData({ ...formData, level: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="UNIVERSITY">มหาวิทยาลัย</SelectItem>
                      <SelectItem value="FACULTY">คณะ</SelectItem>
                      <SelectItem value="DEPARTMENT">ภาควิชา</SelectItem>
                      <SelectItem value="PROGRAM">หลักสูตร</SelectItem>
                      <SelectItem value="OTHER">อื่นๆ</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">วันที่เริ่มต้น</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="endDate">วันที่สิ้นสุด</Label>
                  <Input
                    id="endDate"
                    type="date"
                    value={formData.endDate}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="responsibilities">หน้าที่ความรับผิดชอบ</Label>
                <Textarea
                  id="responsibilities"
                  placeholder="รายละเอียดหน้าที่ความรับผิดชอบ"
                  value={formData.responsibilities}
                  onChange={(e) => setFormData({ ...formData, responsibilities: e.target.value })}
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                ยกเลิก
              </Button>
              <Button onClick={handleSubmit}>
                {editingRecord ? "บันทึกการแก้ไข" : "เพิ่มตำแหน่ง"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">สรุปงานบริหาร</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">จำนวนตำแหน่ง</p>
              <p className="text-2xl font-bold">{records.length}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">คะแนนรวม</p>
              <p className="text-2xl font-bold">{totalScore}</p>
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

      <Card>
        <CardHeader>
          <CardTitle className="text-base">รายการตำแหน่งบริหาร</CardTitle>
          <CardDescription>ตำแหน่งบริหารและคณะกรรมการทั้งหมด</CardDescription>
        </CardHeader>
        <CardContent>
          {records.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Briefcase className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>ยังไม่มีข้อมูลตำแหน่ง</p>
              <p className="text-sm">คลิก "เพิ่มตำแหน่ง" เพื่อเริ่มบันทึกข้อมูล</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[200px]">ตำแหน่ง</TableHead>
                  <TableHead>หน่วยงาน</TableHead>
                  <TableHead className="text-center">ระดับ</TableHead>
                  <TableHead className="text-center">คะแนน</TableHead>
                  <TableHead className="text-right">จัดการ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell className="font-medium">{record.positionTitle}</TableCell>
                    <TableCell>{record.organization}</TableCell>
                    <TableCell className="text-center">
                      <Badge className={getLevelBadgeColor(record.level)}>
                        {getLevelText(record.level)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-center font-medium">{record.score}</TableCell>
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
