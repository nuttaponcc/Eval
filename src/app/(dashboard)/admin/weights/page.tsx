"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Plus, Pencil, Trash2, Shield, Check } from "lucide-react";
import { toast } from "sonner";

interface WeightConfig {
  id: string;
  name: string;
  description: string;
  teachingWeight: number;
  researchWeight: number;
  academicServiceWeight: number;
  administrationWeight: number;
  developmentWeight: number;
  isDefault: boolean;
  isActive: boolean;
}

const initialWeightConfigs: WeightConfig[] = [
  {
    id: "1",
    name: "น้ำหนักมาตรฐาน",
    description: "น้ำหนักมาตรฐานสำหรับอาจารย์ทั่วไป",
    teachingWeight: 40,
    researchWeight: 30,
    academicServiceWeight: 10,
    administrationWeight: 10,
    developmentWeight: 10,
    isDefault: true,
    isActive: true,
  },
  {
    id: "2",
    name: "น้ำหนักสำหรับนักวิจัย",
    description: "น้ำหนักที่เน้นงานวิจัยมากขึ้น",
    teachingWeight: 20,
    researchWeight: 50,
    academicServiceWeight: 10,
    administrationWeight: 10,
    developmentWeight: 10,
    isDefault: false,
    isActive: true,
  },
];

export default function AdminWeightsPage() {
  const [configs, setConfigs] = useState<WeightConfig[]>(initialWeightConfigs);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingConfig, setEditingConfig] = useState<WeightConfig | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    teachingWeight: 40,
    researchWeight: 30,
    academicServiceWeight: 10,
    administrationWeight: 10,
    developmentWeight: 10,
  });

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      teachingWeight: 40,
      researchWeight: 30,
      academicServiceWeight: 10,
      administrationWeight: 10,
      developmentWeight: 10,
    });
    setEditingConfig(null);
  };

  const handleOpenDialog = (config?: WeightConfig) => {
    if (config) {
      setEditingConfig(config);
      setFormData({
        name: config.name,
        description: config.description,
        teachingWeight: config.teachingWeight,
        researchWeight: config.researchWeight,
        academicServiceWeight: config.academicServiceWeight,
        administrationWeight: config.administrationWeight,
        developmentWeight: config.developmentWeight,
      });
    } else {
      resetForm();
    }
    setIsDialogOpen(true);
  };

  const getTotalWeight = () => {
    return (
      formData.teachingWeight +
      formData.researchWeight +
      formData.academicServiceWeight +
      formData.administrationWeight +
      formData.developmentWeight
    );
  };

  const handleSubmit = () => {
    const totalWeight = getTotalWeight();
    if (totalWeight !== 100) {
      toast.error(`น้ำหนักรวมต้องเท่ากับ 100% (ปัจจุบัน: ${totalWeight}%)`);
      return;
    }

    if (editingConfig) {
      setConfigs(configs.map(c =>
        c.id === editingConfig.id
          ? { ...c, ...formData }
          : c
      ));
      toast.success("แก้ไขชุดน้ำหนักเรียบร้อยแล้ว");
    } else {
      const newConfig: WeightConfig = {
        id: Date.now().toString(),
        ...formData,
        isDefault: false,
        isActive: true,
      };
      setConfigs([...configs, newConfig]);
      toast.success("เพิ่มชุดน้ำหนักใหม่เรียบร้อยแล้ว");
    }

    setIsDialogOpen(false);
    resetForm();
  };

  const handleDelete = (id: string) => {
    const config = configs.find(c => c.id === id);
    if (config?.isDefault) {
      toast.error("ไม่สามารถลบชุดน้ำหนักเริ่มต้นได้");
      return;
    }
    setConfigs(configs.filter(c => c.id !== id));
    toast.success("ลบชุดน้ำหนักเรียบร้อยแล้ว");
  };

  const handleSetDefault = (id: string) => {
    setConfigs(configs.map(c => ({
      ...c,
      isDefault: c.id === id,
    })));
    toast.success("ตั้งเป็นค่าเริ่มต้นเรียบร้อยแล้ว");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amber-500">
            <Shield className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">น้ำหนักการประเมิน</h1>
            <p className="text-muted-foreground">จัดการชุดน้ำหนักสำหรับการประเมินผล</p>
          </div>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => handleOpenDialog()}>
              <Plus className="mr-2 h-4 w-4" />
              เพิ่มชุดน้ำหนัก
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-lg">
            <DialogHeader>
              <DialogTitle>
                {editingConfig ? "แก้ไขชุดน้ำหนัก" : "เพิ่มชุดน้ำหนักใหม่"}
              </DialogTitle>
              <DialogDescription>
                กำหนดสัดส่วนน้ำหนักของแต่ละหมวดหมู่ (รวมต้องเท่ากับ 100%)
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="name">ชื่อชุดน้ำหนัก</Label>
                <Input
                  id="name"
                  placeholder="เช่น น้ำหนักมาตรฐาน"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">คำอธิบาย</Label>
                <Input
                  id="description"
                  placeholder="คำอธิบายสั้นๆ"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
              </div>

              <div className="space-y-4 border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <Label>ภาระงานสอน</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      className="w-20 text-right"
                      value={formData.teachingWeight}
                      onChange={(e) => setFormData({ ...formData, teachingWeight: Number(e.target.value) })}
                    />
                    <span>%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <Label>งานวิจัย</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      className="w-20 text-right"
                      value={formData.researchWeight}
                      onChange={(e) => setFormData({ ...formData, researchWeight: Number(e.target.value) })}
                    />
                    <span>%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <Label>บริการวิชาการ</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      className="w-20 text-right"
                      value={formData.academicServiceWeight}
                      onChange={(e) => setFormData({ ...formData, academicServiceWeight: Number(e.target.value) })}
                    />
                    <span>%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <Label>งานบริหาร</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      className="w-20 text-right"
                      value={formData.administrationWeight}
                      onChange={(e) => setFormData({ ...formData, administrationWeight: Number(e.target.value) })}
                    />
                    <span>%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <Label>การพัฒนาตนเอง</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      type="number"
                      min="0"
                      max="100"
                      className="w-20 text-right"
                      value={formData.developmentWeight}
                      onChange={(e) => setFormData({ ...formData, developmentWeight: Number(e.target.value) })}
                    />
                    <span>%</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-2 border-t">
                  <Label className="font-bold">รวม</Label>
                  <Badge variant={getTotalWeight() === 100 ? "default" : "destructive"}>
                    {getTotalWeight()}%
                  </Badge>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>
                ยกเลิก
              </Button>
              <Button onClick={handleSubmit}>
                {editingConfig ? "บันทึกการแก้ไข" : "เพิ่มชุดน้ำหนัก"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">ชุดน้ำหนักทั้งหมด</CardTitle>
          <CardDescription>
            เลือกชุดน้ำหนักที่ต้องการใช้เป็นค่าเริ่มต้น
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ชื่อชุดน้ำหนัก</TableHead>
                <TableHead className="text-center">สอน</TableHead>
                <TableHead className="text-center">วิจัย</TableHead>
                <TableHead className="text-center">บริการ</TableHead>
                <TableHead className="text-center">บริหาร</TableHead>
                <TableHead className="text-center">พัฒนา</TableHead>
                <TableHead className="text-center">สถานะ</TableHead>
                <TableHead className="text-right">จัดการ</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {configs.map((config) => (
                <TableRow key={config.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{config.name}</p>
                      <p className="text-sm text-muted-foreground">{config.description}</p>
                    </div>
                  </TableCell>
                  <TableCell className="text-center">{config.teachingWeight}%</TableCell>
                  <TableCell className="text-center">{config.researchWeight}%</TableCell>
                  <TableCell className="text-center">{config.academicServiceWeight}%</TableCell>
                  <TableCell className="text-center">{config.administrationWeight}%</TableCell>
                  <TableCell className="text-center">{config.developmentWeight}%</TableCell>
                  <TableCell className="text-center">
                    {config.isDefault ? (
                      <Badge className="bg-green-500">ค่าเริ่มต้น</Badge>
                    ) : (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSetDefault(config.id)}
                      >
                        <Check className="mr-1 h-3 w-3" />
                        ตั้งเป็นค่าเริ่มต้น
                      </Button>
                    )}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(config)}>
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDelete(config.id)}
                        disabled={config.isDefault}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
