import React, { useState } from "react";
import { Mail, MessageSquare, Phone, Send, FileText, CheckCheck } from "lucide-react";
import { toast } from "sonner";
import { usePortal } from "@/src/context/PortalContext";
import { MESSAGE_TEMPLATES } from "@/src/data/mockData";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/src/components/ui/card";
import { Button } from "@/src/components/ui/button";
import { Badge } from "@/src/components/ui/badge";
import {
  Input,
  Label,
  Select,
  Textarea,
} from "@/src/components/ui/form-controls";
import { cn } from "@/src/lib/utils";

type Channel = "Email" | "SMS" | "WhatsApp";

export function ParentCommunicationPage() {
  const { learners, communications, addCommunication } = usePortal();

  const [channel, setChannel] = useState<Channel>("WhatsApp");
  const [selectedLearnerId, setSelectedLearnerId] = useState(
    learners[0]?.id || "lrn-101"
  );
  const [subject, setSubject] = useState("Mathematics Progress Update");
  const [message, setMessage] = useState(MESSAGE_TEMPLATES[1].body);

  const selectedLearner =
    learners.find((l) => l.id === selectedLearnerId) ?? learners[0];

  const handleApplyTemplate = (tplId: string) => {
    const tpl = MESSAGE_TEMPLATES.find((t) => t.id === tplId);
    if (!tpl) return;
    setSubject(tpl.subject);
    setMessage(tpl.body);
    toast.info(`Loaded template: ${tpl.label}`);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim() || !selectedLearner) return;

    addCommunication({
      recipientName: selectedLearner.parentName,
      learnerName: selectedLearner.name,
      className: selectedLearner.className,
      channel,
      subject: channel === "Email" ? subject : undefined,
      message: message.trim(),
    });

    toast.success(`${channel} Sent Successfully`, {
      description: `Delivered to ${selectedLearner.parentName} (Parent of ${selectedLearner.name}).`,
    });
    setMessage("");
  };

  const channelButtons: {
    id: Channel;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: "Email", label: "Send Email", icon: Mail },
    { id: "SMS", label: "Send SMS", icon: Phone },
    { id: "WhatsApp", label: "Send WhatsApp", icon: MessageSquare },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Parent Communication
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Reach parents directly via Email, SMS, or WhatsApp with standardized school templates
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Composer */}
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle>Compose Message</CardTitle>
            <CardDescription>
              Select a communication channel, parent recipient, and optional template
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSend} className="space-y-5">
              {/* Channel Selector */}
              <div className="grid grid-cols-3 gap-2">
                {channelButtons.map((btn) => {
                  const Icon = btn.icon;
                  const active = channel === btn.id;
                  return (
                    <button
                      key={btn.id}
                      type="button"
                      onClick={() => setChannel(btn.id)}
                      className={cn(
                        "flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap",
                        active
                          ? "border-[#2563EB] bg-blue-50 text-[#2563EB] dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300"
                          : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                      )}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{btn.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2">
                <Label htmlFor="comm-recipient">Parent / Guardian Recipient</Label>
                <Select
                  id="comm-recipient"
                  value={selectedLearnerId}
                  onChange={(e) => setSelectedLearnerId(e.target.value)}
                >
                  {learners.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.parentName} (Parent of {l.name} · {l.className}) —{" "}
                      {channel === "Email" ? l.parentEmail : l.parentPhone}
                    </option>
                  ))}
                </Select>
              </div>

              {channel === "Email" && (
                <div className="space-y-2">
                  <Label htmlFor="comm-subject">Email Subject</Label>
                  <Input
                    id="comm-subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Enter email subject..."
                  />
                </div>
              )}

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="comm-body">Message</Label>
                  <span className="text-xs text-slate-400 tabular-nums">
                    {message.length} characters
                  </span>
                </div>
                <Textarea
                  id="comm-body"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Write your message to the parent or guardian..."
                  required
                />
              </div>

              <div className="flex items-center justify-between gap-4 pt-1">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Target:{" "}
                  <strong className="text-slate-800 dark:text-slate-200">
                    {channel === "Email"
                      ? selectedLearner?.parentEmail
                      : selectedLearner?.parentPhone}
                  </strong>
                </span>
                <Button type="submit">
                  <Send className="h-4 w-4" />
                  Send {channel}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Message Templates */}
        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-4.5 w-4.5 text-[#2563EB]" />
              Message Templates
            </CardTitle>
            <CardDescription>
              Click a template to populate the message composer
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {MESSAGE_TEMPLATES.map((tpl) => (
              <button
                key={tpl.id}
                type="button"
                onClick={() => handleApplyTemplate(tpl.id)}
                className="w-full rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 text-left transition-colors hover:border-[#2563EB]/50 hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-950/50 dark:hover:border-blue-500/50 dark:hover:bg-blue-950/30 cursor-pointer"
              >
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {tpl.label}
                </p>
                <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                  {tpl.body}
                </p>
              </button>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Recent Communications */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Communications</CardTitle>
          <CardDescription>
            Log of messages sent to parents and guardians
          </CardDescription>
        </CardHeader>
        <CardContent className="divide-y divide-slate-100 dark:divide-slate-800">
          {communications.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-2 py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-start sm:justify-between"
            >
              <div className="space-y-1 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-sm text-slate-900 dark:text-slate-100">
                    {item.recipientName}
                  </span>
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    Parent of {item.learnerName} ({item.className})
                  </span>
                  <Badge
                    variant={
                      item.channel === "WhatsApp"
                        ? "success"
                        : item.channel === "Email"
                        ? "default"
                        : "outline"
                    }
                  >
                    {item.channel}
                  </Badge>
                </div>
                {item.subject && (
                  <p className="text-xs font-medium text-slate-700 dark:text-slate-300">
                    Subject: {item.subject}
                  </p>
                )}
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {item.message}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 shrink-0">
                <CheckCheck className="h-3.5 w-3.5 text-[#10B981]" />
                <span>{item.status}</span>
                <span aria-hidden="true">·</span>
                <span>{item.timestamp}</span>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
