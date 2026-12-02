"use client";
import React, { useEffect, useMemo, useState } from 'react';
import { Check, ChevronDown, Lock, PlayCircle, CheckCircle2, ArrowLeft, ArrowRight } from 'lucide-react';
import { Chapter, Lesson, formatDuration } from '@/data/courses';
import { useEnrollmentStore } from '@/lib/store/enrollment-store';

interface CoursePlayerProps {
  courseId: string;
  courseTitle: string;
  courseSlug: string;
  chapters: Chapter[];
  hasAccess: boolean;
}

export default function CoursePlayer({
  courseId,
  courseTitle,
  courseSlug,
  chapters,
  hasAccess,
}: CoursePlayerProps) {
  const { toggleLesson, isCompleted, courseProgress } = useEnrollmentStore();

  const flat = useMemo(() => chapters.flatMap((ch) => ch.lessons), [chapters]);
  const playable = useMemo(() => flat.filter((l) => l.videoUrl), [flat]);
  const [currentId, setCurrentId] = useState<string | null>(playable[0]?.id ?? null);
  const [mounted, setMounted] = useState(false);
  const [openChapter, setOpenChapter] = useState<string | null>(chapters[0]?.id ?? null);
  const [videoError, setVideoError] = useState<string | null>(null);

  useEffect(() => setMounted(true), []);

  const current = flat.find((l) => l.id === currentId) ?? null;
  const progress = mounted ? courseProgress(courseId) : 0;
  const currentIndex = current ? playable.findIndex((l) => l.id === current.id) : -1;

  const goTo = (offset: number) => {
    const next = playable[currentIndex + offset];
    if (next) setCurrentId(next.id);
  };

  const select = (lesson: Lesson) => {
    setCurrentId(lesson.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pb-6">
      <div className="bg-black relative">
        {current && current.videoUrl ? (
          <>
            <video
              key={current.id}
              src={current.videoUrl}
              controls
              controlsList="nodownload"
              playsInline
              className="w-full aspect-video bg-black"
              onError={() => setVideoError(current.videoUrl)}
              onLoadStart={() => setVideoError(null)}
            />
            {videoError === current.videoUrl && (
              <p className="bg-[#D92B2B] text-white text-[11px] font-semibold px-4 py-2 text-center">
                Vidéo de démonstration indisponible. Vérifiez votre connexion puis rechargez la page.
              </p>
            )}
          </>
        ) : (
          <div className="w-full aspect-video bg-black flex flex-col items-center justify-center text-center px-6">
            <Lock size={32} className="text-white/40 mb-3" />
            <p className="text-white font-bold text-sm mb-1">Vidéo réservée aux inscrits</p>
            <p className="text-white/50 text-xs">Achetez le cours pour débloquer cette leçon.</p>
          </div>
        )}
      </div>

      <div className="px-5 pt-4">
        <div className="flex items-center justify-between mb-1">
          <h1 className="font-black text-black text-base leading-tight pr-3">{courseTitle}</h1>
          <span className="shrink-0 text-xs font-bold text-[#007AFF]">{progress}%</span>
        </div>
        <div className="w-full h-1.5 bg-[#E5E5EA] rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-[#007AFF] rounded-full transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        {current && (
          <div className="mb-4">
            <p className="text-sm font-bold text-black leading-snug">{current.title}</p>
            <p className="text-[11px] text-[#8E8E93]">{formatDuration(current.duration)}</p>
          </div>
        )}

        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => goTo(-1)}
            disabled={currentIndex <= 0}
            className="flex-1 bg-[#F2F2F7] text-black py-3 rounded-2xl font-bold text-xs flex items-center justify-center gap-1 active:scale-95 transition disabled:opacity-40"
          >
            <ArrowLeft size={14} /> Précédent
          </button>
          {current && (
            <button
              onClick={() => toggleLesson(current.id)}
              className={`flex-1 py-3 rounded-2xl font-bold text-xs flex items-center justify-center gap-1 active:scale-95 transition ${
                mounted && isCompleted(current.id)
                  ? 'bg-green-600 text-white'
                  : 'bg-[#007AFF] text-white'
              }`}
            >
              <Check size={14} />
              {mounted && isCompleted(current.id) ? 'Terminé' : 'Marquer terminé'}
            </button>
          )}
          <button
            onClick={() => goTo(1)}
            disabled={currentIndex === -1 || currentIndex >= playable.length - 1}
            className="flex-1 bg-[#F2F2F7] text-black py-3 rounded-2xl font-bold text-xs flex items-center justify-center gap-1 active:scale-95 transition disabled:opacity-40"
          >
            Suivant <ArrowRight size={14} />
          </button>
        </div>

        {!hasAccess && (
          <div className="bg-[#007AFF]/10 rounded-2xl p-4 mb-6">
            <p className="text-xs font-bold text-[#007AFF] mb-1">Mode aperçu</p>
            <p className="text-[11px] text-[#3A3A3C] leading-relaxed">
              Seules les leçons gratuites sont lisibles. Achetez le cours pour débloquer les{' '}
              {flat.length - playable.length} autres leçons.
            </p>
          </div>
        )}

        <h2 className="font-bold text-black text-sm mb-3">Contenu du cours</h2>
        <div className="space-y-2">
          {chapters.map((chapter) => {
            const isOpen = openChapter === chapter.id;
            const done = mounted
              ? chapter.lessons.filter((l) => isCompleted(l.id)).length
              : 0;
            return (
              <div key={chapter.id} className="ios-card overflow-hidden">
                <button
                  onClick={() => setOpenChapter(isOpen ? null : chapter.id)}
                  className="w-full flex items-center justify-between gap-3 px-4 py-3 text-left active:bg-[#F2F2F7] transition"
                >
                  <div className="min-w-0">
                    <p className="font-bold text-[13px] text-black truncate">{chapter.title}</p>
                    <p className="text-[10px] text-[#8E8E93]">
                      {done}/{chapter.lessons.length} terminé{done > 1 ? 's' : ''}
                    </p>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`shrink-0 text-[#8E8E93] transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-[#F2F2F7] divide-y divide-[#F2F2F7]">
                    {chapter.lessons.map((lesson) => {
                      const locked = !lesson.videoUrl;
                      const active = lesson.id === currentId;
                      const completed = mounted && isCompleted(lesson.id);
                      return (
                        <div
                          key={lesson.id}
                          className={`flex items-center gap-2 px-3 py-2.5 transition ${
                            active ? 'bg-[#007AFF]/5' : ''
                          }`}
                        >
                          <button
                            onClick={() => toggleLesson(lesson.id)}
                            disabled={!mounted}
                            aria-label="Marquer comme terminé"
                            className={`shrink-0 w-5 h-5 rounded-full border flex items-center justify-center transition active:scale-90 ${
                              completed
                                ? 'bg-green-600 border-green-600 text-white'
                                : 'border-[#C7C7CC] text-transparent'
                            }`}
                          >
                            <Check size={12} />
                          </button>

                          <button
                            onClick={() => !locked && select(lesson)}
                            disabled={locked}
                            className="min-w-0 flex-1 text-left disabled:cursor-not-allowed"
                          >
                            <p
                              className={`text-[12px] truncate ${
                                active ? 'font-bold text-[#007AFF]' : locked ? 'text-[#C7C7CC]' : 'text-black'
                              }`}
                            >
                              {lesson.title}
                            </p>
                            <p className="text-[10px] text-[#8E8E93] flex items-center gap-1">
                              {locked ? <Lock size={9} /> : active ? <PlayCircle size={9} /> : <CheckCircle2 size={9} />}
                              {formatDuration(lesson.duration)}
                              {lesson.isFreePreview && <span className="text-[#007AFF] font-bold ml-1">Gratuit</span>}
                            </p>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
