import React, { useEffect, useState } from "react";
import {
  Save,
  ScanLine,
  Upload,
  CheckCircle2,
  ArrowRight,
  FileImage,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import { usePortal } from "@/src/context/PortalContext";
import { SAMPLE_MARKSHEET_URL } from "@/src/data/mockData";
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
import { cn } from "@/src/lib/utils";

type ScannerStage = "idle" | "uploaded" | "reading" | "verified";

export function MarksPage() {
  const {
    classes,
    learners,
    assessments,
    marks,
    updateMark,
    bulkUpdateMarks,
    selectedClassId,
    setSelectedClassId,
    selectedAssessmentId,
    setSelectedAssessmentId,
    tasks,
    toggleTask,
  } = usePortal();

  const activeClass =
    classes.find((c) => c.id === selectedClassId) ?? classes[0];

  const classAssessments = assessments.filter(
    (a) => a.classId === activeClass.id
  );

  const activeAssessment =
    classAssessments.find((a) => a.id === selectedAssessmentId) ??
    classAssessments[0] ??
    assessments[0];

  const classLearners = learners.filter((l) => l.classId === activeClass.id);

  // Keep assessment synced when class changes
  useEffect(() => {
    if (
      classAssessments.length > 0 &&
      !classAssessments.some((a) => a.id === selectedAssessmentId)
    ) {
      setSelectedAssessmentId(classAssessments[0].id);
    }
  }, [activeClass.id, classAssessments, selectedAssessmentId, setSelectedAssessmentId]);

  // AI Marksheet Scanner placeholder state
  const [scannerStage, setScannerStage] = useState<ScannerStage>("idle");
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string>("");
  const [detectedRows, setDetectedRows] = useState<
    { learnerId: string; name: string; mark: number }[]
  >([]);

  const getLearnerMark = (learnerId: string): number | "" => {
    if (!activeAssessment) return "";
    const entry = marks.find(
      (m) =>
        m.learnerId === learnerId && m.assessmentId === activeAssessment.id
    );
    return entry && entry.mark !== null ? entry.mark : "";
  };

  const handleSaveMarks = () => {
    if (!activeAssessment) return;
    const marksTask = tasks.find((t) => t.id === "task-2");
    if (marksTask && !marksTask.completed) {
      toggleTask("task-2");
    }
    toast.success("Marks Saved Successfully", {
      description: `${activeAssessment.title} (${activeClass.name}) updated in markbook.`,
    });
  };

  const runScannerPreview = (imgUrl: string, fileName: string) => {
    setPreviewImage(imgUrl);
    setUploadedFileName(fileName);
    setScannerStage("reading");

    setTimeout(() => {
      const total = activeAssessment?.totalMarks || 50;
      const simulated = classLearners.map((l, idx) => {
        const basePct = l.currentAverage / 100;
        const offset = idx % 2 === 0 ? 0.04 : -0.02;
        const score = Math.min(
          total,
          Math.max(0, Math.round(total * (basePct + offset)))
        );
        return { learnerId: l.id, name: l.name, mark: score };
      });
      setDetectedRows(simulated);
      setScannerStage("verified");
    }, 650);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    runScannerPreview(objectUrl, file.name);
  };

  const handleApplyScannedMarks = () => {
    if (!activeAssessment || detectedRows.length === 0) return;
    bulkUpdateMarks(
      activeAssessment.id,
      detectedRows.map((r) => ({ learnerId: r.learnerId, mark: r.mark }))
    );
    toast.success("Scanned Marks Applied", {
      description: `Populated ${detectedRows.length} learner marks into ${activeAssessment.title}. Review and click Save Marks.`,
    });
  };

  const workflowSteps = [
    { key: "upload", label: "Upload Image" },
    { key: "read", label: "AI Reads Marks" },
    { key: "verify", label: "Verify Results" },
    { key: "save", label: "Save Marks" },
  ];

  const activeStepIndex =
    scannerStage === "idle"
      ? 0
      : scannerStage === "uploaded"
      ? 1
      : scannerStage === "reading"
      ? 1
      : 2;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Marks & Grading
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Enter learner scores, review percentages, or scan a paper marksheet
          </p>
        </div>

        <Button onClick={handleSaveMarks}>
          <Save className="h-4 w-4" />
          Save Marks
        </Button>
      </div>

      {/* Class & Assessment Selectors */}
      <Card>
        <CardContent className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="marks-class">Select Class</Label>
            <Select
              id="marks-class"
              value={activeClass.id}
              onChange={(e) => setSelectedClassId(e.target.value)}
            >
              {classes.map((cls) => (
                <option key={cls.id} value={cls.id}>
                  {cls.name} — {cls.subject}
                </option>
              ))}
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="marks-assessment">Select Assessment</Label>
            <Select
              id="marks-assessment"
              value={activeAssessment?.id || ""}
              onChange={(e) => setSelectedAssessmentId(e.target.value)}
            >
              {classAssessments.length === 0 ? (
                <option value="">No assessments for this class</option>
              ) : (
                classAssessments.map((asm) => (
                  <option key={asm.id} value={asm.id}>
                    {asm.title} ({asm.totalMarks} marks)
                  </option>
                ))
              )}
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* AI Marksheet Scanner Feature Card */}
      <Card className="border-blue-200/80 dark:border-blue-900/50">
        <CardHeader className="pb-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <ScanLine className="h-5 w-5 text-[#2563EB] dark:text-blue-400" />
                AI Marksheet Scanner
              </CardTitle>
              <CardDescription className="mt-1">
                Upload a photo of a handwritten marksheet to extract and verify scores before saving
              </CardDescription>
            </div>
            <Badge variant="default">Future AI Workflow Preview</Badge>
          </div>

          {/* 4-Step Pipeline Indicator */}
          <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
            {workflowSteps.map((step, index) => (
              <React.Fragment key={step.key}>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 font-medium",
                    index <= activeStepIndex
                      ? "bg-blue-50 text-[#2563EB] dark:bg-blue-950/70 dark:text-blue-300"
                      : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400"
                  )}
                >
                  <span className="font-mono text-[11px]">0{index + 1}</span>
                  <span>{step.label}</span>
                </span>
                {index < workflowSteps.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                )}
              </React.Fragment>
            ))}
          </div>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* Upload Zone */}
            <div className="lg:col-span-6">
              <label
                htmlFor="marksheet-upload"
                className="flex min-h-[190px] cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-slate-200 bg-slate-50/70 p-6 text-center transition-colors hover:border-[#2563EB]/60 hover:bg-blue-50/30 dark:border-slate-700 dark:bg-slate-950/40 dark:hover:border-blue-500/60"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-blue-50 text-[#2563EB] dark:bg-blue-950/70 dark:text-blue-400">
                  <Upload className="h-5 w-5" />
                </div>
                <p className="mt-3 text-sm font-medium text-slate-900 dark:text-slate-100">
                  Click to upload a marksheet photo
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Supports JPG, PNG, or HEIC up to 10MB
                </p>
                <input
                  id="marksheet-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="sr-only"
                />
              </label>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  {uploadedFileName
                    ? `Selected: ${uploadedFileName}`
                    : "No file selected yet"}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    runScannerPreview(
                      SAMPLE_MARKSHEET_URL,
                      "sample_algebra_marksheet.jpg"
                    )
                  }
                >
                  <FileImage className="h-3.5 w-3.5" />
                  Try Sample Marksheet
                </Button>
              </div>
            </div>

            {/* Scan Preview / Extraction Output */}
            <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-4 lg:col-span-6 dark:border-slate-800 dark:bg-slate-950/50">
              {scannerStage === "idle" && (
                <div className="flex h-full flex-col items-center justify-center py-6 text-center">
                  <Sparkles className="h-7 w-7 text-slate-400" />
                  <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                    Ready to Scan Marksheet
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-slate-500 dark:text-slate-400">
                    Upload a sheet or load the sample marksheet to preview how AI extraction maps scores to {activeClass.name}.
                  </p>
                </div>
              )}

              {scannerStage === "reading" && (
                <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                  <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#2563EB] border-t-transparent" />
                  <p className="mt-3 text-sm font-medium text-slate-900 dark:text-white">
                    Reading handwritten marks...
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Matching learner names against {activeClass.name} roster
                  </p>
                </div>
              )}

              {scannerStage === "verified" && (
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    {previewImage && (
                      <img
                        src={previewImage}
                        alt="Scanned marksheet preview"
                        referrerPolicy="no-referrer"
                        className="h-14 w-20 rounded-lg border border-slate-200 object-cover dark:border-slate-700"
                      />
                    )}
                    <div>
                      <p className="flex items-center gap-1.5 text-sm font-semibold text-[#10B981]">
                        <CheckCircle2 className="h-4 w-4" />
                        {detectedRows.length} Marks Extracted
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Verify results below, then apply to the markbook
                      </p>
                    </div>
                  </div>

                  <div className="max-h-36 overflow-y-auto rounded-lg border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                    <table className="w-full text-left text-xs">
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                        {detectedRows.map((row) => (
                          <tr key={row.learnerId}>
                            <td className="px-3 py-2 font-medium text-slate-800 dark:text-slate-200">
                              {row.name}
                            </td>
                            <td className="px-3 py-2 text-right font-mono font-semibold tabular-nums text-[#2563EB] dark:text-blue-400">
                              {row.mark} / {activeAssessment?.totalMarks || 50}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex items-center justify-end gap-2">
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setScannerStage("idle");
                        setPreviewImage(null);
                        setUploadedFileName("");
                      }}
                    >
                      Clear
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="accent"
                      onClick={handleApplyScannedMarks}
                    >
                      Verify & Apply Marks
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Markbook Table */}
      <Card>
        <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>
              {activeAssessment
                ? `${activeAssessment.title} — ${activeClass.name}`
                : `${activeClass.name} Markbook`}
            </CardTitle>
            <CardDescription>
              Total Marks:{" "}
              <span className="font-mono font-medium tabular-nums">
                {activeAssessment?.totalMarks ?? 100}
              </span>{" "}
              · Pass Threshold: 50%
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-xs font-medium text-slate-500 dark:border-slate-800 dark:text-slate-400">
                  <th className="py-3 pr-4 font-medium">Learner Name</th>
                  <th className="px-4 py-3 font-medium">Mark</th>
                  <th className="px-4 py-3 font-medium text-right">Percentage</th>
                  <th className="py-3 pl-4 text-right font-medium">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                {classLearners.map((learner) => {
                  const total = activeAssessment?.totalMarks ?? 100;
                  const val = getLearnerMark(learner.id);
                  const pct =
                    val === "" ? null : Math.round((Number(val) / total) * 100);

                  return (
                    <tr
                      key={learner.id}
                      className="hover:bg-slate-50/70 dark:hover:bg-slate-800/40"
                    >
                      <td className="py-3.5 pr-4">
                        <p className="font-medium text-slate-900 dark:text-slate-100">
                          {learner.name}
                        </p>
                        <p className="font-mono text-xs text-slate-400">
                          {learner.studentNumber}
                        </p>
                      </td>

                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-2">
                          <Input
                            type="number"
                            min={0}
                            max={total}
                            value={val}
                            onChange={(e) => {
                              if (!activeAssessment) return;
                              const raw = e.target.value;
                              if (raw === "") {
                                updateMark(learner.id, activeAssessment.id, null);
                              } else {
                                const num = Math.min(
                                  total,
                                  Math.max(0, Number(raw))
                                );
                                updateMark(learner.id, activeAssessment.id, num);
                              }
                            }}
                            className="h-9 w-24 font-mono tabular-nums"
                            aria-label={`Mark for ${learner.name}`}
                          />
                          <span className="text-xs text-slate-400 tabular-nums">
                            / {total}
                          </span>
                        </div>
                      </td>

                      <td className="px-4 py-3.5 text-right font-semibold tabular-nums text-slate-900 dark:text-slate-100">
                        {pct === null ? "—" : `${pct}%`}
                      </td>

                      <td className="py-3.5 pl-4 text-right">
                        {pct === null ? (
                          <Badge variant="outline">Pending</Badge>
                        ) : pct < 50 ? (
                          <Badge variant="destructive">At-Risk (&lt; 50%)</Badge>
                        ) : pct >= 80 ? (
                          <Badge variant="success">Distinction</Badge>
                        ) : (
                          <Badge variant="default">Pass</Badge>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex justify-end border-t border-slate-100 pt-4 dark:border-slate-800">
            <Button onClick={handleSaveMarks}>
              <Save className="h-4 w-4" />
              Save Marks
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
