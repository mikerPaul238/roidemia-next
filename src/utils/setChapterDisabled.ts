import { CHAPTER_HISTORY_STATUS } from '@/constants/chapter';
import { Chapter } from '@/types/chapter';
interface SetChapterDisabledParams {
    userId: string;
    creatorId: string;
    chapters: Chapter[];
}

export const setChapterDisabled = ({ userId, creatorId, chapters }: SetChapterDisabledParams) => {
    let newChapterList = chapters?.map((chapter, index) => {
        if (
            userId == creatorId ||
            chapter.chapterIndex == 0 ||
            index == 0 ||
            chapter.readStatus == CHAPTER_HISTORY_STATUS.FINISHED ||
            (index > 0 && chapters[index - 1].readStatus == CHAPTER_HISTORY_STATUS.FINISHED)
        ) {
            return { ...chapter, isDisabled: false };
        }
        return chapter.isDisabled ? chapter : { ...chapter, isDisabled: true };
    });

    return newChapterList;
};
