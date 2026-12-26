"use client";

import type { Dispatch, SetStateAction } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

type NextPrevButtonProps = {
  pos: number;
  setPos: Dispatch<SetStateAction<number>>;
  onNext: () => void;
  isLast: boolean;
};

function NextPrevButton({ pos, setPos, onNext, isLast }: NextPrevButtonProps) {
  return (
    <div className="flex items-center justify-between w-full mt-4 pt-4 border-t border-gray-100">
      <button
        type="button"
        onClick={() => setPos((p) => p - 1)}
        disabled={pos === 0}
        className="flex items-center gap-1 text-sm sm:text-base font-semibold px-3 py-2 rounded-lg text-gray-700
        hover:bg-primary-100 hover:text-primary-600 transition-colors duration-200
        disabled:opacity-40 disabled:pointer-events-none"
      >
        <ChevronLeft size={20} />
        <span>Previous</span>
      </button>

      {isLast ? (
        <button
          type="submit"
          className="rounded-full bg-primary-500 px-5 py-2.5 text-sm sm:text-base font-medium
          text-white transition-colors hover:bg-primary-600 cursor-pointer"
        >
          Submit
        </button>
      ) : (
        <button
          type="button"
          onClick={onNext}
          className="flex items-center gap-1 text-sm sm:text-base font-semibold px-3 py-2 rounded-lg text-gray-700
          hover:bg-primary-100 hover:text-primary-600 transition-colors duration-200"
        >
          <span>Next</span>
          <ChevronRight size={20} />
        </button>
      )}
    </div>
  );
}

export default NextPrevButton;
