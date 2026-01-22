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
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Pencil, Trash2, TrendingUp } from "lucide-react";
import { toast } from "sonner";

interface DevelopmentRecord {
  id: string;
  title: string;
  developmentType: string;
  organizer: string;
  location: string;
  country: string;
  hours: number;
  startDate: string;
  hasCertificate: boolean;
  score: number;
}

export default function DevelopmentPage() {
  const [records, setRecords] = useState<DevelopmentRecord[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<DevelopmentRecord | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    developmentType: "TRAINING",
    organizer: "",
    location: "",
    country: "ไทย",
    hours: 0,
    startDate: "",
    hasCertificate: false,
  });

  const resetForm = () => {
    setFormData({
      title: "",
      developmentType: "TRAINING",
      organizer: "",
      location: "",
      country: "ไทย",
      hours: 0,
      startDate: "",
      hasCertificate: false,
    });
    setEditingRecord(null);
  };

  const handleOpenDialog = (record?: DevelopmentRecord) => {
    if (record) {
      setEditingRecord(record);
      setFormData({
        title: record.title,
        developmentType: record.developmentType,
        organizer: record.organizer,
        location: record.location,
        country: record.country,
        hours: record.hours,
        startDate: record.startDate,
        hasCertificate: record.hasCertificate,
      });
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const calculateScore = () => {
    let score = formData.hours * 0.25;
    if (formData.country !== "ไทย") score *= 1.5;
    if (formData.hasCertificate) score += 2;
    if (formData.developmentType === "DEGREE") score += 10;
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
      const newRecord: DevelopmentRecord = {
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

  const getTypeText = (type: string) => {
    const types: Record<string, string> = {
      TRAINING: "อบรม",
      SEMINAR: "สัมมนา",
      CONFERENCE: "ประชุมวิชาการ",
      WORKSHOP: "เชิงปฏิบัติการ",
      STUDY_VISIT: "ศึกษาดูงาน",
      DEGREE: "ศึกษาต่อ",
      CERTIFICATION: "ใบรับรอง",
      OTHER: "อื่นๆ",
    };
    return types[type] || type;
  };

  const totalScore = records.reduce((sum, r) => sum + r.score, 0);
  const totalHours = records.reduce((sum, r) => sum + r.hours, 0);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-pink-500">
            <TrendingUp className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">การพัฒนาตนเอง</h1>
            <p className="text-muted-foreground">บันทึกการอบรม สัมมนา และศึกษาดูงาน</p>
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
                กรอกข้อมูลกิจกรรมพัฒนาตนเอง
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="title">ชื่อกิจกรรม/หลักสูตร</Label>
                <Textarea
                  id="title"
                  placeholder="ชื่อการอบรม/สัมมนา/หลักสูตร"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>ประเภทกิจกรรม</Label>
                  <Select
                    value={formData.developmentType}
                    onValueChange={(value) => setFormData({ ...formData, developmentType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="TRAINING">อบรม</SelectItem>
                      <SelectItem value="SEMINAR">สัมมนา</SelectItem>
                      <SelectItem value="CONFERENCE">ประชุมวิชาการ</SelectItem>
                      <SelectItem value="WORKSHOP">เชิงปฏิบัติการ</SelectItem>
                      <SelectItem value="STUDY_VISIT">ศึกษาดูงาน</SelectItem>
                      <SelectItem value="DEGREE">ศึกษาต่อ</SelectItem>
                      <SelectItem value="CERTIFICATION">ใบรับรอง/Certificate</SelectItem>
                      <SelectItem value="OTHER">อื่นๆ</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="organizer">หน่วยงานที่จัด</Label>
                  <Input
                    id="organizer"
                    placeholder="ชื่อหน่วยงานที่จัด"
                    value={formData.organizer}
                    onChange={(e) => setFormData({ ...formData, organizer: e.target.value })}
                  />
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
                  <Label htmlFor="country">ประเทศ</Label>
                  <Input
                    id="country"
                    placeholder="ประเทศ"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">วันที่</Label>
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

              <div className="flex items-center space-x-2">
                <Checkbox
                  id="hasCertificate"
                  checked={formData.hasCertificate}
                  onCheckedChange={(checked) => setFormData({ ...formData, hasCertificate: checked as boolean })}
                />
                <Label htmlFor="hasCertificate" className="text-sm font-normal">
                  มีใบประกาศนียบัตร/Certificate
                </Label>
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
          <CardTitle className="text-base">สรุปการพัฒนาตนเอง</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">จำนวนกิจกรรม</p>
              <p className="text-2xl font-bold">{records.length}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground">ชั่วโมงรวม</p>
              <p className="text-2xl font-bold">{totalHours}</p>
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
          <CardTitle className="text-base">รายการกิจกรรมพัฒนาตนเอง</CardTitle>
          <CardDescription>การอบรม สัมมนา และกิจกรรมพัฒนาตนเองทั้งหมด</CardDescription>
        </CardHeader>
        <CardContent>
          {records.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <TrendingUp className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>ยังไม่มีข้อมูลกิจกรรม</p>
              <p className="text-sm">คลิก "เพิ่มกิจกรรม" เพื่อเริ่มบันทึกข้อมูล</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[200px]">ชื่อกิจกรรม</TableHead>
                  <TableHead className="text-center">ประเภท</TableHead>
                  <TableHead className="text-center">ชั่วโมง</TableHead>
                  <TableHead className="text-center">ใบรับรอง</TableHead>
                  <TableHead className="text-center">คะแนน</TableHead>
                  <TableHead className="text-right">จัดการ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell>
                      <p className="font-medium line-clamp-2">{record.title}</p>
                      {record.organizer && (
                        <p className="text-sm text-muted-foreground">{record.organizer}</p>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="secondary">{getTypeText(record.developmentType)}</Badge>
                    </TableCell>
                    <TableCell className="text-center">{record.hours}</TableCell>
                    <TableCell className="text-center">
                      {record.hasCertificate ? (
                        <Badge className="bg-green-500">มี</Badge>
                      ) : (
                        <Badge variant="outline">ไม่มี</Badge>
                      )}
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
