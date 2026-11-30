import React, { useState } from "react";
import { Plus, Calendar, ClipboardList, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { usePortal } from "@/src/context/PortalContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import { Input, Label, Select } from "@/src/components/ui/form-controls";

export function AssessmentsPage() {
  const { classes, assessments, createAssessment, navigate } = usePortal();

  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("Mathematics");
  const [classId, setClassId] = useState(classes[0]?.id || "cls-8a");
  const [term, setTerm] = useState<"Term 1" | "Term 2" | "Term 3" | "Term 4">("Term 3");
  const [totalMarks, setTotalMarks] = useState("100");
  const [date, setDate] = useState("2026-12-03");
  const [filterTerm, setFilterTerm] = useState<string>("All");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error("Please enter an Assessment Title");
      return;
    }
    const targetClass = classes.find((c) => c.id === classId) || classes[0];
    const parsedMarks = Math.max(1, Number(totalMarks) || 100);

    createAssessment({
      title: title.trim(),
      subject,
      classId: targetClass.id,
      className: targetClass.name,
      term,
      totalMarks: parsedMarks,
      date,
    });

    toast.success("Assessment Created", {
      description: `${title.trim()} (${targetClass.name} · ${parsedMarks} marks) added to markbook.`,
    });

    setTitle("");
  };

  const filteredAssessments =
    filterTerm === "All"
      ? assessments
      : assessments.filter((a) => a.term === filterTerm);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Assessments
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Create new tests, exams, and assignments, or open markbooks for grading
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Create Assessment Form */}
        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Plus className="h-4.5 w-4.5 text-[#2563EB]" />
              New Assessment
            </CardTitle>
            <CardDescription>
              Schedule a new assessment and link it directly to your marks register
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="asm-title">Assessment Title</Label>
                <Input
                  id="asm-title"
                  placeholder="e.g. Term 3 Geometry Class Test"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="asm-subject">Subject</Label>
                  <Select
                    id="asm-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  >
                    <option value="Mathematics">Mathematics</option>
                    <option value="Advanced Mathematics">Advanced Mathematics</option>
                    <option value="Mathematical Literacy">Mathematical Literacy</option>
                    <option value="Physical Sciences">Physical Sciences</option>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="asm-class">Class</Label>
                  <Select
                    id="asm-class"
                    value={classId}
                    onChange={(e) => setClassId(e.target.value)}
                  >
                    {classes.map((cls) => (
                      <option key={cls.id} value={cls.id}>
                        {cls.name}
                      </option>
                    ))}
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="asm-term">Term</Label>
                  <Select
                    id="asm-term"
                    value={term}
                    onChange={(e) =>
                      setTerm(
                        e.target.value as "Term 1" | "Term 2" | "Term 3" | "Term 4"
                      )
                    }
                  >
                    <option value="Term 1">Term 1</option>
                    <option value="Term 2">Term 2</option>
                    <option value="Term 3">Term 3</option>
                    <option value="Term 4">Term 4</option>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="asm-marks">Total Marks</Label>
                  <Input
                    id="asm-marks"
                    type="number"
                    min={1}
                    max={500}
                    value={totalMarks}
                    onChange={(e) => setTotalMarks(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="asm-date">Assessment Date</Label>
                <Input
                  id="asm-date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>

              <Button type="submit" className="w-full">
                Create Assessment
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Active Assessments List */}
        <Card className="lg:col-span-7">
          <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <ClipboardList className="h-4.5 w-4.5 text-[#2563EB]" />
                Scheduled & Active Assessments
              </CardTitle>
              <CardDescription>
                {filteredAssessments.length} assessments across your classes
              </CardDescription>
            </div>
            <div className="w-full sm:w-36">
              <Select
                value={filterTerm}
                onChange={(e) => setFilterTerm(e.target.value)}
                aria-label="Filter assessments by term"
              >
                <option value="All">All Terms</option>
                <option value="Term 1">Term 1</option>
                <option value="Term 2">Term 2</option>
                <option value="Term 3">Term 3</option>
                <option value="Term 4">Term 4</option>
              </Select>
            </div>
          </CardHeader>

          <CardContent className="divide-y divide-slate-100 dark:divide-slate-800">
            {filteredAssessments.map((asm) => (
              <div
                key={asm.id}
                className="flex flex-col gap-3 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-slate-900 dark:text-slate-100">
                      {asm.title}
                    </p>
                    <Badge
                      variant={
                        asm.status === "Graded"
                          ? "success"
                          : asm.status === "Pending Grading"
                          ? "warning"
                          : "default"
                      }
                    >
                      {asm.status}
                    </Badge>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                    <span>{asm.className}</span>
                    <span aria-hidden="true">·</span>
                    <span>{asm.subject}</span>
                    <span aria-hidden="true">·</span>
                    <span>{asm.term}</span>
                    <span aria-hidden="true">·</span>
                    <span>Total: {asm.totalMarks}</span>
                    <span aria-hidden="true">·</span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {asm.date}
                    </span>
                  </div>
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    navigate("marks", {
                      classId: asm.classId,
                      assessmentId: asm.id,
                    })
                  }
                  className="shrink-0"
                >
                  Enter Marks
                  <ArrowRight className="h-3.5 w-3.5" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
