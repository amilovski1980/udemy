"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { notFound, useParams } from 'next/navigation';
import {
  ArrowLeft,
  Plus,
  ChevronUp,
  ChevronDown,
  Trash2,
  Video,
  Save,
  Eye,
  EyeOff,
} from 'lucide-react';
import { useStudioStore, slugify } from '@/lib/store/studio-store';
import { categories, levels, LEVEL_LABELS, formatDuration, CourseLevel } from '@/data/courses';

export default function StudioCourseEditor() {
  const params = useParams<{ id: string }>();
  const courseId = params?.id;
  const { courses, updateCourse, addChapter, renameChapter, deleteChapter, moveChapter, addLesson, deleteLesson, moveLesson } =
    useStudioStore();

  const course = courses.find((c) => c.id === courseId);
  const [mounted, setMounted] = useState(false);
  const [chapterTitle, setChapterTitle] = useState('');
  const [openLessonFor, setOpenLessonFor] = useState<string | null>(null);
  const [lessonDraft, setLessonDraft] = useState({ title: '', videoUrl: '', minutes: '', isFreePreview: false });

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="pt-12 text-center text-[#8E8E93] text-sm">Chargement…</div>;
  }

  if (!course) return notFound();

  const submitChapter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chapterTitle.trim()) return;
    addChapter(course.id, chapterTitle);
    setChapterTitle('');
  };

  const submitLesson = (chapterId: string) => {
    if (!lessonDraft.title.trim()) return;
    const minutes = Number(lessonDraft.minutes);
    addLesson(course.id, chapterId, {
      title: lessonDraft.title,
      videoUrl: lessonDraft.videoUrl,
      duration: Number.isFinite(minutes) && minutes > 0 ? Math.round(minutes * 60) : 0,
      isFreePreview: lessonDraft.isFreePreview,
    });
    setLessonDraft({ title: '', videoUrl: '', minutes: '', isFreePreview: false });
    setOpenLessonFor(null);
  };

  return (
    <div className="animate-in fade-in duration-500 pb-4">
      <Link
        href="/studio"
        className="inline-flex items-center gap-1.5 text-[#007AFF] text-xs font-semibold mb-4 active:opacity-60"
      >
        <ArrowLeft size={14} /> Studio
      </Link>

      <section className="ios-card p-4 mb-5">
        <h1 className="text-lg font-black text-black mb-3">Informations du cours</h1>
        <div className="space-y-3">
          <FormRow label="Titre">
            <input
              value={course.title}
              onChange={(e) => updateCourse(course.id, { title: e.target.value, slug: slugify(e.target.value) })}
              className="field"
            />
          </FormRow>
          <FormRow label="Slug (URL)">
            <input value={course.slug} readOnly className="field text-[#8E8E93]" />
          </FormRow>
          <FormRow label="Description">
            <textarea
              value={course.description}
              onChange={(e) => updateCourse(course.id, { description: e.target.value })}
              rows={3}
              placeholder="Ce que les étudiants vont apprendre…"
              className="field resize-none"
            />
          </FormRow>
          <div className="grid grid-cols-2 gap-3">
            <FormRow label="Prix (€)">
              <input
                type="number"
                min={0}
                step="0.01"
                value={course.price}
                onChange={(e) => updateCourse(course.id, { price: Number(e.target.value) || 0 })}
                className="field"
              />
            </FormRow>
            <FormRow label="Catégorie">
              <select
                value={course.category}
                onChange={(e) => updateCourse(course.id, { category: e.target.value })}
                className="field"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </FormRow>
          </div>
          <FormRow label="Niveau">
            <select
              value={course.level}
              onChange={(e) => updateCourse(course.id, { level: e.target.value as CourseLevel })}
              className="field"
            >
              {levels.map((l) => (
                <option key={l} value={l}>
                  {LEVEL_LABELS[l]}
                </option>
              ))}
            </select>
          </FormRow>
          <FormRow label="Miniature (URL)">
            <input
              value={course.thumbnailUrl}
              onChange={(e) => updateCourse(course.id, { thumbnailUrl: e.target.value })}
              className="field"
            />
          </FormRow>

          <div className="flex gap-2 pt-1">
            <button
              onClick={() => updateCourse(course.id, { isPublished: !course.isPublished })}
              className={`flex-1 py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition ${
                course.isPublished ? 'bg-green-600 text-white' : 'bg-[#F2F2F7] text-black'
              }`}
            >
              {course.isPublished ? <Eye size={14} /> : <EyeOff size={14} />}
              {course.isPublished ? 'Publié' : 'Brouillon'}
            </button>
            <Link
              href={`/courses/${course.slug}`}
              className="flex-1 bg-[#007AFF]/10 text-[#007AFF] py-2.5 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 active:scale-95 transition"
            >
              <Eye size={14} /> Aperçu
            </Link>
          </div>
          <p className="text-[10px] text-[#8E8E93] flex items-center gap-1">
            <Save size={10} /> Les modifications sont enregistrées automatiquement.
          </p>
        </div>
      </section>

      <section className="mb-5">
        <h2 className="text-lg font-black text-black mb-3">
          Programme ({course.chapters.length} chapitre{course.chapters.length > 1 ? 's' : ''})
        </h2>

        <form onSubmit={submitChapter} className="flex gap-2 mb-3">
          <input
            value={chapterTitle}
            onChange={(e) => setChapterTitle(e.target.value)}
            placeholder="Titre du nouveau chapitre"
            className="field flex-1"
          />
          <button
            type="submit"
            disabled={!chapterTitle.trim()}
            className="shrink-0 bg-[#007AFF] text-white px-4 rounded-xl font-bold text-xs active:scale-95 transition disabled:opacity-50"
          >
            <Plus size={16} />
          </button>
        </form>

        {course.chapters.length === 0 && (
          <div className="ios-card p-6 text-center">
            <p className="text-sm text-[#8E8E93]">Aucun chapitre. Ajoutez-en un pour commencer.</p>
          </div>
        )}

        <div className="space-y-2">
          {course.chapters.map((chapter, chapterIndex) => {
            const chapterDuration = chapter.lessons.reduce((t, l) => t + l.duration, 0);
            return (
              <div key={chapter.id} className="ios-card p-3">
                <div className="flex items-center gap-2">
                  <input
                    value={chapter.title}
                    onChange={(e) => renameChapter(course.id, chapter.id, e.target.value)}
                    className="flex-1 bg-transparent font-bold text-[13px] text-black outline-none border-b border-transparent focus:border-[#007AFF]/40 pb-0.5"
                  />
                  <div className="flex items-center gap-0.5 shrink-0">
                    <IconBtn
                      label="Monter le chapitre"
                      disabled={chapterIndex === 0}
                      onClick={() => moveChapter(course.id, chapter.id, -1)}
                    >
                      <ChevronUp size={14} />
                    </IconBtn>
                    <IconBtn
                      label="Descendre le chapitre"
                      disabled={chapterIndex === course.chapters.length - 1}
                      onClick={() => moveChapter(course.id, chapter.id, 1)}
                    >
                      <ChevronDown size={14} />
                    </IconBtn>
                    <IconBtn
                      label="Supprimer le chapitre"
                      danger
                      onClick={() => {
                        if (confirm(`Supprimer « ${chapter.title} » et ses leçons ?`)) deleteChapter(course.id, chapter.id);
                      }}
                    >
                      <Trash2 size={13} />
                    </IconBtn>
                  </div>
                </div>
                <p className="text-[10px] text-[#8E8E93] mt-0.5 mb-2">
                  {chapter.lessons.length} leçon{chapter.lessons.length > 1 ? 's' : ''}
                  {chapterDuration > 0 ? ` · ${formatDuration(chapterDuration)}` : ''}
                </p>

                <div className="space-y-1">
                  {chapter.lessons.map((lesson, lessonIndex) => (
                    <div key={lesson.id} className="flex items-center gap-2 bg-[#F2F2F7] rounded-xl px-2.5 py-2">
                      <Video size={12} className={lesson.videoUrl ? 'text-[#007AFF] shrink-0' : 'text-[#C7C7CC] shrink-0'} />
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] font-semibold text-black truncate">{lesson.title}</p>
                        <p className="text-[9px] text-[#8E8E93]">
                          {lesson.duration > 0 ? formatDuration(lesson.duration) : 'Durée non définie'}
                          {lesson.isFreePreview ? ' · Aperçu gratuit' : ''}
                          {!lesson.videoUrl ? ' · Sans vidéo' : ''}
                        </p>
                      </div>
                      <div className="flex items-center gap-0.5 shrink-0">
                        <IconBtn
                          label="Monter la leçon"
                          disabled={lessonIndex === 0}
                          onClick={() => moveLesson(course.id, chapter.id, lesson.id, -1)}
                        >
                          <ChevronUp size={12} />
                        </IconBtn>
                        <IconBtn
                          label="Descendre la leçon"
                          disabled={lessonIndex === chapter.lessons.length - 1}
                          onClick={() => moveLesson(course.id, chapter.id, lesson.id, 1)}
                        >
                          <ChevronDown size={12} />
                        </IconBtn>
                        <IconBtn
                          label="Supprimer la leçon"
                          danger
                          onClick={() => deleteLesson(course.id, chapter.id, lesson.id)}
                        >
                          <Trash2 size={12} />
                        </IconBtn>
                      </div>
                    </div>
                  ))}
                </div>

                {openLessonFor === chapter.id ? (
                  <div className="mt-2 bg-white border border-[#007AFF]/30 rounded-xl p-3 space-y-2">
                    <input
                      autoFocus
                      value={lessonDraft.title}
                      onChange={(e) => setLessonDraft({ ...lessonDraft, title: e.target.value })}
                      placeholder="Titre de la leçon"
                      className="field"
                    />
                    <input
                      value={lessonDraft.videoUrl}
                      onChange={(e) => setLessonDraft({ ...lessonDraft, videoUrl: e.target.value })}
                      placeholder="URL de la vidéo (mp4 ou HLS)"
                      className="field"
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={0}
                        value={lessonDraft.minutes}
                        onChange={(e) => setLessonDraft({ ...lessonDraft, minutes: e.target.value })}
                        placeholder="Durée (min)"
                        className="field flex-1"
                      />
                      <label className="flex items-center gap-1.5 text-[11px] text-black font-semibold shrink-0">
                        <input
                          type="checkbox"
                          checked={lessonDraft.isFreePreview}
                          onChange={(e) => setLessonDraft({ ...lessonDraft, isFreePreview: e.target.checked })}
                          className="accent-[#007AFF]"
                        />
                        Aperçu
                      </label>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => submitLesson(chapter.id)}
                        disabled={!lessonDraft.title.trim()}
                        className="flex-1 bg-[#007AFF] text-white py-2 rounded-lg font-bold text-[11px] active:scale-95 transition disabled:opacity-50"
                      >
                        Ajouter la leçon
                      </button>
                      <button
                        onClick={() => setOpenLessonFor(null)}
                        className="px-3 bg-[#F2F2F7] text-[#8E8E93] py-2 rounded-lg font-bold text-[11px] active:scale-95 transition"
                      >
                        Annuler
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setOpenLessonFor(chapter.id);
                      setLessonDraft({ title: '', videoUrl: '', minutes: '', isFreePreview: false });
                    }}
                    className="mt-2 w-full border border-dashed border-[#C7C7CC] rounded-xl py-2 text-[11px] font-bold text-[#007AFF] flex items-center justify-center gap-1 active:scale-[0.98] transition"
                  >
                    <Plus size={12} /> Ajouter une leçon
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

const FormRow = ({ label, children }: { label: string; children: React.ReactNode }) => (
  <div>
    <label className="block text-[11px] font-semibold text-[#8E8E93] mb-1">{label}</label>
    {children}
  </div>
);

const IconBtn = ({
  label,
  onClick,
  disabled,
  danger,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: React.ReactNode;
}) => (
  <button
    type="button"
    onClick={onClick}
    disabled={disabled}
    aria-label={label}
    className={`p-1.5 rounded-lg active:scale-90 transition disabled:opacity-30 ${
      danger ? 'text-red-600 bg-red-50' : 'text-[#8E8E93] bg-white'
    }`}
  >
    {children}
  </button>
);
