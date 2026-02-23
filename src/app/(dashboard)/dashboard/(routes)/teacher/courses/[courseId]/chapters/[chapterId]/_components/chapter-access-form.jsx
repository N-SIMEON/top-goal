"use client";

import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { Pencil } from "lucide-react";

export const ChapterAccessForm = ({ initialData, courseId, chapterId }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isFree, setIsFree] = useState(!!initialData.isFree);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const router = useRouter();

  const toggleEdit = () => setIsEditing((prev) => !prev);

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await axios.patch(`/api/courses/${courseId}/chapters/${chapterId}`, {
        isFree,
      });
      toast.success("Chapter updated");
      toggleEdit();
      router.refresh();
    } catch {
      toast.error("Something went wrong");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mt-6 border bg-slate-100 rounded-md p-4">
      <div className="font-medium flex items-center justify-between">
        Chapter access
        <button onClick={toggleEdit} className="bg-transparent text-blue-500 flex items-center">
          {isEditing ? (
            <>Cancel</>
          ) : (
            <>
              <Pencil className="h-4 w-4 mr-2" />
              Edit access
            </>
          )}
        </button>
      </div>

      {!isEditing && (
        <p className={`text-sm mt-2 ${!initialData.isFree ? "text-slate-500 italic" : ""}`}>
          {initialData.isFree ? "This chapter is free for preview." : "This chapter is not free."}
        </p>
      )}

      {isEditing && (
        <form onSubmit={onSubmit} className="space-y-4 mt-4">
          <label className="flex items-center space-x-2 p-4 border rounded-md">
            <input
              type="checkbox"
              checked={isFree}
              onChange={(e) => setIsFree(e.target.checked)}
            />
            <span>Check this box to make this chapter free for preview</span>
          </label>

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-500 text-white px-4 py-2 rounded disabled:opacity-50"
          >
            Save
          </button>
        </form>
      )}
    </div>
  );
};
