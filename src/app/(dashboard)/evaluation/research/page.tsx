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
import { Plus, Pencil, Trash2, FlaskConical } from "lucide-react";
import { toast } from "sonner";

interface ResearchRecord {
  id: string;
  title: string;
  researchType: string;
  status: string;
  fundingSource: string;
  fundingAmount: number;
  role: string;
  publicationType: string;
  journalName: string;
  score: number;
}

export default function ResearchEvaluationPage() {
  const [records, setRecords] = useState<ResearchRecord[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingRecord, setEditingRecord] = useState<ResearchRecord | null>(null);

  const [formData, setFormData] = useState({
    title: "",
    researchType: "INTERNAL",
    status: "IN_PROGRESS",
    fundingSource: "",
    fundingAmount: 0,
    role: "PRINCIPAL",
    publicationType: "",
    journalName: "",
  });

  const resetForm = () => {
    setFormData({
      title: "",
      researchType: "INTERNAL",
      status: "IN_PROGRESS",
      fundingSource: "",
      fundingAmount: 0,
      role: "PRINCIPAL",
      publicationType: "",
      journalName: "",
    });
    setEditingRecord(null);
  };

  const handleOpenDialog = (record?: ResearchRecord) => {
    if (record) {
      setEditingRecord(record);
      setFormData({
        title: record.title,
        researchType: record.researchType,
        status: record.status,
        fundingSource: record.fundingSource,
        fundingAmount: record.fundingAmount,
        role: record.role,
        publicationType: record.publicationType,
        journalName: record.journalName,
      });
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const calculateScore = () => {
    let score = 0;
    if (formData.role === "PRINCIPAL") score += 10;
    else if (formData.role === "CO_RESEARCHER") score += 5;

    if (formData.publicationType === "JOURNAL_INTERNATIONAL") score += 20;
    else if (formData.publicationType === "JOURNAL_NATIONAL") score += 10;
    else if (formData.publicationType === "CONFERENCE_INTERNATIONAL") score += 8;
    else if (formData.publicationType === "CONFERENCE_NATIONAL") score += 5;

    return score;
  };

  const handleSubmit = () => {
    const score = calculateScore();

    if (editingRecord) {
      setRecords(records.map(r =>
        r.id === editingRecord.id
          ? { ...r, ...formData, score }
          : r
      ));
      toast.success("แก้ไขข้อมูลเรียบร้อยแล้ว");
    } else {
      const newRecord: ResearchRecord = {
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "PROPOSED": return <Badge variant="outline">เสนอโครงการ</Badge>;
      case "IN_PROGRESS": return <Badge className="bg-blue-500">กำลังดำเนินการ</Badge>;
      case "COMPLETED": return <Badge className="bg-green-500">เสร็จสิ้น</Badge>;
      case "PUBLISHED": return <Badge className="bg-purple-500">ตีพิมพ์แล้ว</Badge>;
      default: return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getRoleText = (role: string) => {
    switch (role) {
      case "PRINCIPAL": return "หัวหน้าโครงการ";
      case "CO_RESEARCHER": return "ผู้ร่วมวิจัย";
      case "ASSISTANT": return "ผู้ช่วยวิจัย";
      default: return role;
    }
  };

  const totalScore = records.reduce((sum, r) => sum + r.score, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-green-500">
            <FlaskConical className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">งานวิจัย</h1>
            <p className="text-muted-foreground">บันทึกโครงการวิจัยและผลงานตีพิมพ์</p>
          </div>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              เพิ่มงานวิจัย
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {editingRecord ? "แก้ไขข้อมูลงานวิจัย" : "เพิ่มงานวิจัยใหม่"}
              </DialogTitle>
              <DialogDescription>
                กรอกข้อมูลโครงการวิจัยหรือผลงานตีพิมพ์
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4 max-h-[60vh] overflow-y-auto">
              <div className="space-y-2">
                <Label htmlFor="title">ชื่อโครงการวิจัย/ผลงาน</Label>
                <Textarea
                  id="title"
                  placeholder="ชื่อโครงการวิจัยหรือชื่อบทความ"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>ประเภททุนวิจัย</Label>
                  <Select
                    value={formData.researchType}
                    onValueChange={(value) => setFormData({ ...formData, researchType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="INTERNAL">ทุนภายใน</SelectItem>
                      <SelectItem value="EXTERNAL">ทุนภายนอก</SelectItem>
                      <SelectItem value="SELF_FUNDED">ทุนส่วนตัว</SelectItem>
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
                      <SelectItem value="PROPOSED">เสนอโครงการ</SelectItem>
                      <SelectItem value="IN_PROGRESS">กำลังดำเนินการ</SelectItem>
                      <SelectItem value="COMPLETED">เสร็จสิ้น</SelectItem>
                      <SelectItem value="PUBLISHED">ตีพิมพ์แล้ว</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="fundingSource">แหล่งทุน</Label>
                  <Input
                    id="fundingSource"
                    placeholder="ชื่อหน่วยงานที่ให้ทุน"
                    value={formData.fundingSource}
                    onChange={(e) => setFormData({ ...formData, fundingSource: e.target.value })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fundingAmount">จำนวนเงินทุน (บาท)</Label>
                  <Input
                    id="fundingAmount"
                    type="number"
                    min="0"
                    value={formData.fundingAmount}
                    onChange={(e) => setFormData({ ...formData, fundingAmount: Number(e.target.value) })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>บทบาทในโครงการ</Label>
                <Select
                  value={formData.role}
                  onValueChange={(value) => setFormData({ ...formData, role: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="PRINCIPAL">หัวหน้าโครงการ</SelectItem>
                    <SelectItem value="CO_RESEARCHER">ผู้ร่วมวิจัย</SelectItem>
                    <SelectItem value="ASSISTANT">ผู้ช่วยวิจัย</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>ประเภทการตีพิมพ์</Label>
                  <Select
                    value={formData.publicationType}
                    onValueChange={(value) => setFormData({ ...formData, publicationType: value })}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="เลือกประเภท (ถ้ามี)" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="JOURNAL_INTERNATIONAL">วารสารนานาชาติ</SelectItem>
                      <SelectItem value="JOURNAL_NATIONAL">วารสารระดับชาติ</SelectItem>
                      <SelectItem value="CONFERENCE_INTERNATIONAL">การประชุมนานาชาติ</SelectItem>
                      <SelectItem value="CONFERENCE_NATIONAL">การประชุมระดับชาติ</SelectItem>
                      <SelectItem value="BOOK">หนังสือ/ตำรา</SelectItem>
                      <SelectItem value="PATENT">สิทธิบัตร</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="journalName">ชื่อวารสาร/การประชุม</Label>
                  <Input
                    id="journalName"
                    placeholder="ชื่อวารสารหรือการประชุม"
                    value={formData.journalName}
                    onChange={(e) => setFormData({ ...formData, journalName: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                ยกเลิก
              </Button>
              <Button onClick={handleSubmit}>
                {editingRecord ? "บันทึกการแก้ไข" : "เพิ่มงานวิจัย"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Summary Card */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">สรุปงานวิจัย</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <p className="text-sm text-muted-foreground">จำนวนโครงการ/ผลงาน</p>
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

      {/* Data Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">รายการงานวิจัย</CardTitle>
          <CardDescription>โครงการวิจัยและผลงานตีพิมพ์ทั้งหมด</CardDescription>
        </CardHeader>
        <CardContent>
          {records.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <FlaskConical className="h-12 w-12 mx-auto mb-4 opacity-50" />
              <p>ยังไม่มีข้อมูลงานวิจัย</p>
              <p className="text-sm">คลิก "เพิ่มงานวิจัย" เพื่อเริ่มบันทึกข้อมูล</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="min-w-[200px]">ชื่อโครงการ/ผลงาน</TableHead>
                  <TableHead className="text-center">บทบาท</TableHead>
                  <TableHead className="text-center">สถานะ</TableHead>
                  <TableHead className="text-center">คะแนน</TableHead>
                  <TableHead className="text-right">จัดการ</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.map((record) => (
                  <TableRow key={record.id}>
                    <TableCell>
                      <div>
                        <p className="font-medium line-clamp-2">{record.title}</p>
                        {record.journalName && (
                          <p className="text-sm text-muted-foreground">{record.journalName}</p>
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <Badge variant="outline">{getRoleText(record.role)}</Badge>
                    </TableCell>
                    <TableCell className="text-center">
                      {getStatusBadge(record.status)}
                    </TableCell>
                    <TableCell className="text-center font-medium">{record.score}</TableCell>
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
