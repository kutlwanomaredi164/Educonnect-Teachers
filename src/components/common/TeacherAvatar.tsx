import React, { useState } from "react";
import { TEACHER_PROFILE } from "@/src/data/mockData";
import { cn } from "@/src/lib/utils";

interface TeacherAvatarProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function TeacherAvatar({ className, size = "md" }: TeacherAvatarProps) {
  const [imgError, setImgError] = useState(false);

  const sizeClasses = {
    sm: "h-8 w-8 text-xs",
    md: "h-9 w-9 text-sm",
    lg: "h-20 w-20 text-xl",
  }[size];

  if (imgError) {
    return (
      <div
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full bg-[#2563EB] font-semibold text-white",
          sizeClasses,
          className
        )}
        aria-label={TEACHER_PROFILE.name}
      >
        TM
      </div>
    );
  }

  return (
    <img
      src={TEACHER_PROFILE.avatarUrl}
      alt={TEACHER_PROFILE.name}
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={cn(
        "shrink-0 rounded-full object-cover ring-1 ring-slate-200 dark:ring-slate-700",
        sizeClasses,
        className
      )}
    />
  );
}
