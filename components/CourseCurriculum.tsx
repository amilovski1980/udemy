"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, PlayCircle, Lock, Video } from 'lucide-react';
import { Chapter, formatDuration } from '@/data/courses';

interface CourseCurriculumProps {
  chapters: Chapter[];
  courseSlug: string;
}

export default function CourseCurriculum({ chapters, courseSlug }: CourseCurriculumProps) {
  const [open, setOpen] = useState<string | null>(chapters[0]?.id ?? null);

  return (
    <div className="space-y-2">
      {[...chapters]
        .sort((a, b) => a.position - b.position)
        .map((chapter) => {
          const isOpen = open === chapter.id;
          const chapterDuration = chapter.lessons.reduce((t, l) => t + l.duration, 0);
          return (
            <div key={chapter.id} className="ios-card overflow-hidden">
              <button
                onClick={() => setOpen(isOpen ? null : chapter.id)}
                className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left active:bg-white/50 transition"
              >
                <div className="min-w-0">
                  <p className="font-bold text-sm text-[#10173A] truncate">{chapter.title}</p>
                  <p className="text-[11px] text-[#6C7495]">
                    {chapter.lessons.length} leçon{chapter.lessons.length > 1 ? 's' : ''} ·{' '}
                    {formatDuration(chapterDuration)}
                  </p>
                </div>
                <ChevronDown
                  size={18}
                  className={`shrink-0 text-[#6C7495] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                />
              </button>

              {isOpen && (
                <div className="border-t border-white/60 divide-y divide-white/50">
                  {[...chapter.lessons]
                    .sort((a, b) => a.position - b.position)
                    .map((lesson) => (
                      <div key={lesson.id} className="flex items-center gap-3 px-4 py-3">
                        {lesson.isFreePreview ? (
                          <PlayCircle size={16} className="text-[#2F5BFF] shrink-0" />
                        ) : (
                          <Lock size={14} className="text-[#C3CBE6] shrink-0" />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] text-[#10173A] truncate">{lesson.title}</p>
                          <p className="text-[10px] text-[#6C7495] flex items-center gap-1">
                            <Video size={10} /> {formatDuration(lesson.duration)}
                          </p>
                        </div>
                        {lesson.isFreePreview && (
                          <Link
                            href={`/learn/${courseSlug}`}
                            className="text-[10px] font-bold text-[#2F5BFF] bg-[#2F5BFF]/10 px-2 py-1 rounded-full shrink-0"
                          >
                            Aperçu
                          </Link>
                        )}
                      </div>
                    ))}
                </div>
              )}
            </div>
          );
        })}
    </div>
  );
}
