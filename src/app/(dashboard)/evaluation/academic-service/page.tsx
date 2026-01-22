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
import { Plus, Pencil, Trash2, Users } from "lucide-react";
import { toast } from "sonner";

interface ServiceRecord {
  id: string;
  title: string;
  serviceType: string;
  role: string;
  location: string;
  targetGroup: string;
  hours: number;
  startDate: string;
  score: number;
}

export default function AcademicServicePage() {
  const [records, setRecords] = useState<ServiceRecord[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<ServiceRecord | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    serviceType: "TRAINING",
    role: "PARTICIPANT",
    location: "",
    targetGroup: "",
    hours: 0,
    startDate: "",
  });

  const resetForm = () => {
    setFormData({
      title: "",
      serviceType: "TRAINING",
      role: "PARTICIPANT",
      location: "",
      targetGroup: "",
      hours: 0,
      startDate: "",
    });
    setEditingRecord(null);
  };

  const handleOpenDialog = (record?: ServiceRecord) => {
    if (record) {
      setEditingRecord(record);
      setFormData({
        title: record.title,
        serviceType: record.serviceType,
        role: record.role,
        location: record.location,
        targetGroup: record.targetGroup,
        hours: record.hours,
        startDate: record.startDate,
      });
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const calculateScore = () => {
    let score = formData.hours * 0.5;
    if (formData.role === "ORGANIZER") score *= 2;
    else if (formData.role === "SPEAKER") score *= 1.5;
    return Math.round(score * 10) / 10;
  };

  const handleSubmit = () => {
    const score = calculateScore();

    if (editingRecord) {
      setRecords(records.map(r =>
        r.id === editingRecord.id ? { ...r, ...formData, score } : r
      ));
      toast.success("แก้ไขข้อมูลเรียบร้อยแล้ว");
    } else {
      const newRecord: ServiceRecord = {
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

  const getServiceTypeText = (type: string) => {
    const types: Record<string, string> = {
      TRAINING: "อบรม/สัมมนา",
      CONSULTING: "ที่ปรึกษา",
      COMMITTEE: "กรรมการภายนอก",
      SPEAKER: "วิทยากร",
      REVIEWER: "ผู้ทรงคุณวุฒิ",
      COMMUNITY: "บริการชุมชน",
      OTHER: "อื่นๆ",
    };
    return types[type] || type;
  };

  const getRoleText = (role: string) => {
    const roles: Record<string, string> = {
      ORGANIZER: "ผู้จัด",
      SPEAKER: "วิทยากร",
      COMMITTEE: "กรรมการ",
      PARTICIPANT: "ผู้เข้าร่วม",
    };
    return roles[role] || role;
  };

  const totalScore = records.reduce((sum, r) => sum + r.score, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-purple-500">
            <Users className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">บริการวิชาการ</h1>
            <p className="text-muted-foreground">บันทึกกิจกรรมบริการวิชาการแก่สังคม</p>
          </div>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              เพิ่มกิจกรรม
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingRecord ? "แก้ไขข้อมูลกิจกรรม" : "เพิ่มกิจกรรมใหม่"}
              </DialogTitle>
              <DialogDescription>
                กรอกข้อมูลกิจกรรมบริการวิชาการ
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">ชื่อกิจกรรม/โครงการ</Label>
                <Textarea
                  id="title"
                  placeholder="ชื่อกิจกรรมบริการวิชาการ"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>ประเภทกิจกรรม</Label>
                  <Select
                    value={formData.serviceType}
                    onValueChange={(value) => setFormData({ ...formData, serviceType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="TRAINING">อบรม/สัมมนา</SelectItem>
                      <SelectItem value="CONSULTING">ที่ปรึกษา</SelectItem>
                      <SelectItem value="COMMITTEE">กรรมการภายนอก</SelectItem>
                      <SelectItem value="SPEAKER">วิทยากร</SelectItem>
                      <SelectItem value="REVIEWER">ผู้ทรงคุณวุฒิ</SelectItem>
                      <SelectItem value="COMMUNITY">บริการชุมชน</SelectItem>
                      <SelectItem value="OTHER">อื่นๆ</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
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
                      <SelectItem value="ORGANIZER">ผู้จัด</SelectItem>
                      <SelectItem value="SPEAKER">วิทยากร</SelectItem>
                      <SelectItem value="COMMITTEE">กรรมการ</SelectItem>
                      <SelectItem value="PARTICIPANT">ผู้เข้าร่วม</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">สถานที่</Label>
                  <Input
                    id="location"
                    placeholder="สถานที่จัดกิจกรรม"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="targetGroup">กลุ่มเป้าหมาย</Label>
                  <Input
                    id="targetGroup"
                    placeholder="เช่น นักเรียน, ชุมชน"
                    value={formData.targetGroup}
                    onChange={(e) => setFormData({ ...formData, targetGroup: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">วันที่จัดกิจกรรม</Label>
                  <Input
                    id="startDate"
                    type="date"
                    value={formData.startDate}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="hours">จำนวนชั่วโมง</Label>
                  <Input
                    id="hours"
                    type="number"
                    min="0"
                    value={formData.hours}
                    onChange={(e) => setFormData({ ...formData, hours: Number(e.target.value) })}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                ยกเลิก
              </Button>
              <Button onClick={handleSubmit}>
                {editingRecord ? "บันทึกการแก้ไข" : "เพิ่มกิจกรรม"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">สรุปบริการวิชาการ</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">จำนวนกิจกรรม</p>
              <p className="text-2xl font-bold">{records.length}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">คะแนนรวม</p>
              <p className="text-2xl font-bold">{totalScore.toFixed(1)}</p>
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
          <CardTitle className="text-base">รายการกิจกรรมบริการวิชาการ</CardTitle>
          <CardDescription>กิจกรรมบริการวิชาการทั้งหมด</CardDescription>
        </CardHeader>
        <CardContent>
          {records.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>ยังไม่มีข้อมูลกิจกรรม</p>
              <p className="text-sm">คลิก "เพิ่มกิจกรรม" เพื่อเริ่มบันทึกข้อมูล</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[200px]">ชื่อกิจกรรม</TableHead>
                  <TableHead className="text-center">ประเภท</TableHead>
                  <TableHead className="text-center">บทบาท</TableHead>
                  <TableHead className="text-center">ชั่วโมง</TableHead>
                  <TableHead className="text-center">คะแนน</TableHead>
                  <TableHead className="text-right">จัดการ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell>
                      <p className="font-medium line-clamp-2">{record.title}</p>
                      {record.location && (
                        <p className="text-sm text-muted-foreground">{record.location}</p>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary">{getServiceTypeText(record.serviceType)}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline">{getRoleText(record.role)}</Badge>
                    </TableCell>
                    <TableCell className="text-center">{record.hours}</TableCell>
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
