"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Settings, Calendar, Lock, Bell, Save } from "lucide-react";
import { toast } from "sonner";

export default function AdminSettingsPage() {
  const [settings, setSettings] = useState({
    academicYear: "2567",
    semester: "1",
    isEvaluationOpen: true,
    allowLateSubmission: false,
    notifyOnSubmission: true,
    autoCalculateScore: true,
  });

  const handleSave = () => {
    toast.success("บันทึกการตั้งค่าเรียบร้อยแล้ว");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-lg bg-gray-500">
            <Settings className="h-5 w-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">ตั้งค่าระบบ</h1>
            <p className="text-muted-foreground">จัดการการตั้งค่าระบบประเมินผล</p>
          </div>
        </div>
        <Button onClick={handleSave}>
          <Save className="mr-2 h-4 w-4" />
          บันทึกการตั้งค่า
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Academic Period Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-blue-500" />
              <CardTitle className="text-base">ช่วงเวลาการประเมิน</CardTitle>
            </div>
            <CardDescription>
              กำหนดปีการศึกษาและภาคเรียนสำหรับการประเมิน
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="academicYear">ปีการศึกษา</Label>
                <Select
                  value={settings.academicYear}
                  onValueChange={(value) => setSettings({ ...settings, academicYear: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="2565">2565</SelectItem>
                    <SelectItem value="2566">2566</SelectItem>
                    <SelectItem value="2567">2567</SelectItem>
                    <SelectItem value="2568">2568</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="semester">ภาคเรียน</Label>
                <Select
                  value={settings.semester}
                  onValueChange={(value) => setSettings({ ...settings, semester: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">ภาคเรียนที่ 1</SelectItem>
                    <SelectItem value="2">ภาคเรียนที่ 2</SelectItem>
                    <SelectItem value="3">ภาคฤดูร้อน</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Access Control */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Lock className="h-5 w-5 text-orange-500" />
              <CardTitle className="text-base">การเข้าถึงระบบ</CardTitle>
            </div>
            <CardDescription>
              กำหนดสิทธิ์และช่วงเวลาการกรอกข้อมูล
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>เปิดรับการประเมิน</Label>
                <p className="text-sm text-muted-foreground">
                  อนุญาตให้บุคลากรกรอกข้อมูลการประเมิน
                </p>
              </div>
              <Switch
                checked={settings.isEvaluationOpen}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, isEvaluationOpen: checked })
                }
              />
            </div>
            <Separator />
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>อนุญาตส่งล่าช้า</Label>
                <p className="text-sm text-muted-foreground">
                  อนุญาตให้ส่งข้อมูลหลังครบกำหนด
                </p>
              </div>
              <Switch
                checked={settings.allowLateSubmission}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, allowLateSubmission: checked })
                }
              />
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-green-500" />
              <CardTitle className="text-base">การแจ้งเตือน</CardTitle>
            </div>
            <CardDescription>
              กำหนดการแจ้งเตือนของระบบ
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>แจ้งเตือนเมื่อส่งข้อมูล</Label>
                <p className="text-sm text-muted-foreground">
                  ส่งอีเมลแจ้งเตือนเมื่อมีการส่งข้อมูล
                </p>
              </div>
              <Switch
                checked={settings.notifyOnSubmission}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, notifyOnSubmission: checked })
                }
              />
            </div>
          </CardContent>
        </Card>

        {/* Calculation Settings */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Settings className="h-5 w-5 text-purple-500" />
              <CardTitle className="text-base">การคำนวณคะแนน</CardTitle>
            </div>
            <CardDescription>
              กำหนดวิธีการคำนวณคะแนนประเมิน
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <Label>คำนวณคะแนนอัตโนมัติ</Label>
                <p className="text-sm text-muted-foreground">
                  คำนวณคะแนนทันทีเมื่อกรอกข้อมูล
                </p>
              </div>
              <Switch
                checked={settings.autoCalculateScore}
                onCheckedChange={(checked) =>
                  setSettings({ ...settings, autoCalculateScore: checked })
                }
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
